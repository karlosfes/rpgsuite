import { rules, switches } from "./automation.js";
import { useState } from "preact/hooks";
import { X, Check, Trash2 } from "lucide-preact";
import { modules, metrics, slots, kinds, clean } from "./campaign.js";

function fieldsFor(c, k) {
  const s = c.state;
  const num = "number",
    area = "textarea",
    check = "checkbox";
  const turns = c.turns
    .slice(-30)
    .map((m, i) => [
      m.id,
      i + 1 + " · " + (m.name || m.role) + " · " + m.content.slice(0, 65),
    ]);
  const simple = (...keys) => keys.map((x) => [x]);
  return {
    range: [
      ["start", "First turn", turns],
      ["end", "Last turn", turns],
    ],
    editText: [
      ["body", "Message", area],
      ["remove", "Delete this message", check],
    ],
    scene: [
      ...simple(
        "location",
        "date",
        "time",
        "weather",
        "occasion",
        "mood",
        "present",
      ),
      ...s.prefs.trackers.map((n, i) => ["extra" + i, n]),
    ],
    add: [
      ["name", "Item name"],
      ["kind", "Type", kinds],
      ["detail", "Description", area],
      ["weight", "Weight", num],
      ["price", "Value", num],
      ["power", "Power / recovery", num],
      ["slot", "Gear slot", slots],
      ["count", "Quantity", num],
    ],
    hero: [
      ...metrics.map((n) => [
        n,
        n === "hunger" ? "Fullness" : n.toUpperCase(),
        num,
      ]),
      ["xp", "XP", num],
      ["coins", "Coins", num],
    ],
    effect: [
      ["name", "Effect"],
      ["turns", "Turns", num],
    ],
    skill: [
      ["name", "Skill"],
      ["bonus", "d20 bonus", num],
      ["cost", "Mana cost", num],
    ],
    quest: [
      ["name", "Quest"],
      ["detail", "Objective", area],
      ["reward", "Coin reward", num],
    ],
    place: [
      ["name", "Location or room"],
      ["region"],
      ["area", "District"],
      ["detail", "Description", area],
      ["key", "Key item (optional)"],
      ["present", "Who's here"],
    ],
    cast: [
      ["name"],
      ["role"],
      ["place", "Whereabouts"],
      ["bond", "Bond (0–100)", num],
      ["status"],
      ["relationship"],
      ["outfit"],
      ["stats", "Traits · Name = score, one per line", area],
      ["lens", "Character lens · voice and motives", area],
    ],
    note: [
      ["title"],
      ["kind", "Collection", ["Diary", "Arc", "Memory", "Event", "Reminder"]],
      ["date", "In-world date"],
      ["body", "Entry", area],
      ["pinned", "Include in continuity", check],
      ["folded", "Fold these turns in main chat prompts", check],
    ],
    thread: [
      ["name", "Contact or group"],
      ["members", "Members"],
      ["topic", "Conversation goal"],
    ],
    vendor: [
      ["name", "Merchant"],
      ["wares", "One per line · name, price, type, power", area],
    ],
    craft: [
      ["base", "Base item", s.bag.map((i) => [i.id, i.name])],
      ["other", "Material (consumed)", s.bag.map((i) => [i.id, i.name])],
      ["name", "Result name"],
    ],
    settings: [
      [
        "profile",
        "Analysis connection",
        [
          ["", "Use active profile"],
          ...(c.profiles || []).map((p) => [p.id, p.name]),
        ],
      ],
      ["language", "Response language"],
      ["depth", "Recent turns (1–30)", num],
      ["guide", "Extra guidance for the model", area],
      ["trackers", "Custom scene fields · comma separated"],
      ["capacity", "Carry capacity", num],
      ["inject", "Include RPG continuity in main chat", check],
      ["inline", "Show controls on character replies", check],
      ["speak", "Read new phone replies aloud", check],
      ["auto", "Auto RPG · one model call per new reply", check],
    ],
    image: [["prompt", "Illustration prompt", area]],
  };
}
const titles = {
  range: "Summarize an arc",
  editText: "Edit message",
  settings: "Settings",
  hero: "Edit hero",
  scene: "Set the scene",
  add: "Pack an item",
  skill: "Learn skill",
  effect: "Add effect",
  quest: "Quest",
  place: "Map entry",
  cast: "Character",
  note: "Journal entry",
  thread: "Contact or group",
  vendor: "New merchant",
  craft: "Workbench",
  image: "Scene art",
};
const defaults = (s, k) =>
  ({
    add: {
      kind: "Supply",
      slot: "Weapon",
      weight: 1,
      price: 5,
      power: 10,
      count: 1,
    },
    craft: { base: s.bag[0]?.id, other: s.bag[1]?.id },
    quest: { reward: 15 },
    effect: { turns: 3 },
    skill: { bonus: 2, cost: 5 },
    note: { kind: "Diary", date: s.scene.date },
    cast: { bond: 50 },
    hero: { ...s.hero, coins: s.coins },
    scene: {
      ...s.scene,
      ...Object.fromEntries(
        s.prefs.trackers.map((n, i) => [
          "extra" + i,
          s.scene.fields?.find((f) => f.name === n)?.value || "",
        ]),
      ),
    },
    settings: {
      ...s.prefs,
      rules: rules(s.prefs),
      trackers: s.prefs.trackers.join(", "),
      capacity: s.capacity,
    },
    vendor: { wares: "Tonic, 8, Remedy, 20\nDried fruit, 3, Food, 15" },
    image: {
      prompt: [s.scene.location, s.scene.time, s.scene.weather, s.scene.mood]
        .filter(Boolean)
        .join(", "),
    },
  })[k] || {};

function prepare(c) {
  const { kind, value } = c.form;
  const d = { ...defaults(c.state, kind), ...value };
  if (kind === "range") {
    d.start = c.turns.slice(-c.state.prefs.depth)[0]?.id;
    d.end = c.turns.at(-1)?.id;
  }
  if (kind === "cast")
    d.stats = Array.isArray(d.stats)
      ? d.stats
          .map((x) => clean(x?.name) + " = " + Number(x?.value || 0))
          .join("\n")
      : "";
  return d;
}
function submit(c, k, d) {
  const val = { ...d };
  if (k === "range") {
    const first = c.turns.findIndex((t) => t.id === d.start),
      last = c.turns.findIndex((t) => t.id === d.end);
    if (first < 0 || last < first || last - first >= 30)
      return c.showError(Error("Choose up to 30 consecutive turns in order."));
    return c.ai("arc", c.turns[last], false, c.turns.slice(first, last + 1));
  }
  if (k === "thread") delete val.messages;
  if (k === "image") return c.image(d.prompt);
  if (k === "settings" && +d.rules.eventMin > +d.rules.eventMax)
    return c.showError(
      Error("Earliest letter must come before or at the latest letter."),
    );
  if (k === "settings")
    return c.commit({
      type: k,
      value: {
        ...d,
        trackers: d.trackers
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      },
    });
  if (k === "add" && d.id) return c.commit({ ...d, type: "editItem" });
  if (k === "add")
    return c.commit({
      type: k,
      items: Array.from(
        { length: Math.min(40, Math.max(1, +d.count || 1)) },
        () => d,
      ),
    });
  if (k === "scene")
    return c.commit({
      type: k,
      value: {
        ...d,
        fields: c.state.prefs.trackers.map((n, i) => ({
          name: n,
          value: d["extra" + i],
        })),
      },
    });
  if (k === "craft")
    return c.commit({ type: k, id: d.base, other: d.other, name: d.name });
  if (k === "cast")
    val.stats = d.stats
      .split("\n")
      .filter((x) => x.trim())
      .map((line) => {
        const [name, value] = line.split("=");
        return { name, value };
      });
  if (k === "vendor")
    val.wares = d.wares
      .split("\n")
      .filter((x) => x.trim())
      .map((line) => {
        const [name, price, kind, power] = line.split(",").map((x) => x.trim());
        return { name, price, kind, power };
      });
  return c.commit(
    { ...val, type: k },
    k === "thread" && !val.id
      ? () => (c.thread = c.state.threads.at(-1).id)
      : null,
  );
}
export function Form({ c }) {
  const { kind: k, value } = c.form;
  const [d, set] = useState(() => prepare(c));
  const change = (key, val) => set({ ...d, [key]: val });
  const close = () => {
    c.form = null;
    c.error = "";
    c.changed();
  };
  if (k === "delete")
    return (
      <section class="panel">
        <h2>Remove {value.label}?</h2>
        <p>You can undo your last saved action.</p>
        <div class="actions">
          <button onClick={close}>Cancel</button>
          <button
            class="danger"
            onClick={() =>
              c.commit({ type: "delete", list: value.list, id: value.id })
            }
          >
            <Trash2 /> Remove
          </button>
        </div>
      </section>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(c, k, d);
      }}
    >
      <div class="line">
        <h2>{k === "add" && d.id ? "Edit item" : titles[k]}</h2>
        <button type="button" aria-label="Close form" onClick={close}>
          <X />
        </button>
      </div>
      {k === "range" && (
        <p>
          Choose from the last 30 turns. Review and edit the summary before
          saving. The original chat stays intact.
        </p>
      )}
      {k === "note" && d.kind === "Arc" && d.range?.length > 0 && (
        <p>
          Folding replaces {d.range.length}{" "}
          {d.range.length === 1 ? "turn" : "turns"} with this summary in model
          prompts when the full range is present and continuity is on. Uncheck
          to restore them.
        </p>
      )}
      {k === "craft" && (
        <p>
          The base inherits half the material’s power and its full value.
          Durability returns to 100%.
        </p>
      )}
      {k === "settings" && (
        <p>
          AI tasks use your chosen Lumiverse profile. Phone replies receive only
          their own thread and your guidance.
        </p>
      )}
      {fieldsFor(c, k)
        [k].filter(
          ([key]) =>
            (key !== "slot" || d.kind === "Gear") &&
            (key !== "count" || !d.id) &&
            (key !== "folded" || (d.kind === "Arc" && d.range?.length)) &&
            (key !== "pinned" || d.kind !== "Arc" || !d.folded),
        )
        .map(([key, label, type = "text"]) => {
          const val = d[key] ?? "",
            props = {
              name: key,
              value: val,
              onInput: (e) => change(key, e.currentTarget.value),
              required: [
                "name",
                "body",
                "title",
                "prompt",
                "language",
              ].includes(key),
            };
          if (type === "checkbox")
            return (
              <label key={key} class="toggle">
                <input
                  type="checkbox"
                  checked={!!val}
                  onChange={(e) => change(key, e.target.checked)}
                />
                {label}
              </label>
            );
          return (
            <label key={key}>
              {label || key[0].toUpperCase() + key.slice(1)}
              {Array.isArray(type) ? (
                <select {...props}>
                  {type.map((x) => (
                    <option value={Array.isArray(x) ? x[0] : x}>
                      {Array.isArray(x) ? x[1] : x}
                    </option>
                  ))}
                </select>
              ) : type === "textarea" ? (
                <textarea {...props} rows={key === "body" ? 7 : 3} />
              ) : (
                <input
                  {...props}
                  type={type}
                  step={key === "weight" ? 0.1 : 1}
                  min={
                    type === "number" ? (key === "bonus" ? -10 : 0) : undefined
                  }
                />
              )}
            </label>
          );
        })}
      {k === "settings" && (
        <>
          <details class="rules">
            <summary>Automatic updates</summary>
            <p>
              Choose what the model tracks. Turning off a tool below pauses its
              updates. Phone initiative shares contact names with the story
              model, never your private messages.
            </p>
            {Object.entries(switches).map(([k, label]) => (
              <label class="toggle" key={k}>
                <input
                  type="checkbox"
                  name={k}
                  checked={d.rules.enabled.includes(k)}
                  onChange={(e) =>
                    change("rules", {
                      ...d.rules,
                      enabled: e.target.checked
                        ? [...d.rules.enabled, k]
                        : d.rules.enabled.filter((v) => v !== k),
                    })
                  }
                />
                {label}
              </label>
            ))}
            <h3>Timing</h3>
            <p>
              A letter arrives after a random number of replies. The timer
              pauses while you have an open quest. Direct story offers can
              arrive sooner.
            </p>
            <div class="grid">
              {[
                ["eventMin", "Earliest letter"],
                ["eventMax", "Latest letter"],
                ["diaryEvery", "Diary every"],
                ["phoneEvery", "Phone every"],
                ["hungerEvery", "Hunger every"],
                ["hungerLoss", "Satiety cost"],
                ["starve", "Starvation HP"],
              ].map(([k, label]) => (
                <label key={k}>
                  {label}
                  <input
                    name={k}
                    type="number"
                    min={k === "starve" ? 0 : 1}
                    max={k === "starve" ? 25 : k === "hungerLoss" ? 50 : 100}
                    value={d.rules[k]}
                    required
                    onInput={(e) =>
                      change("rules", {
                        ...d.rules,
                        [k]: e.currentTarget.value,
                      })
                    }
                  />
                </label>
              ))}
            </div>
          </details>
          <h3>Visible tools</h3>
          <p>Hidden tools keep their data.</p>
          <div class="grid">
            {modules.map((n) => (
              <label class="toggle">
                <input
                  type="checkbox"
                  checked={!d.hidden.includes(n)}
                  onChange={(e) =>
                    change(
                      "hidden",
                      e.target.checked
                        ? d.hidden.filter((t) => t !== n)
                        : [...d.hidden, n],
                    )
                  }
                />
                {n}
              </label>
            ))}
          </div>
        </>
      )}
      <div class="actions">
        <button type="button" onClick={close}>
          Cancel
        </button>
        <button class="primary" disabled={!!c.busy}>
          <Check />
          {k === "range"
            ? "Summarize"
            : k === "image"
              ? "Generate"
              : k === "craft"
                ? "Craft"
                : "Save"}
        </button>
      </div>
    </form>
  );
}
export function Review({ c }) {
  const { items, task, action } = c.review;
  const [picks, set] = useState(() => items?.map(() => true));
  const list = items || action.wares;
  const selected = items?.filter((_, i) => picks[i]);
  return (
    <section>
      <h2>
        {task === "scene" ? "Review scene" : action?.name || "Choose loot"}
      </h2>
      {list ? (
        list.map((i, n) => (
          <label class="panel line">
            {items && (
              <input
                type="checkbox"
                checked={picks[n]}
                onChange={() => set(picks.map((p, j) => (n === j ? !p : p)))}
              />
            )}
            <span>
              <b>{clean(i.name)}</b>
              <small>{clean(i.detail)}</small>
            </span>
            <small>{Number(i.price || 0)} gold</small>
          </label>
        ))
      ) : (
        <div class="panel">
          {Object.entries(action.value)
            .filter(([, v]) => typeof v === "string" && v)
            .map(([k, v]) => (
              <p>
                <b>{k}</b> · {v}
              </p>
            ))}
          {action.value.fields?.map((f) => (
            <p>
              {f.name} · {f.value}
            </p>
          ))}
          {action.thought && (
            <blockquote>{clean(action.thought, 1200)}</blockquote>
          )}
          {action.ambient && <p>{clean(action.ambient, 750)}</p>}
          {action.people.map((p) => (
            <p>
              {p.name} · {p.status} · Bond {p.bond}
            </p>
          ))}
        </div>
      )}
      <div class="actions">
        <button
          onClick={() => {
            c.review = null;
            c.changed();
          }}
        >
          Cancel
        </button>
        <button
          class="primary"
          disabled={!!c.busy || selected?.length === 0}
          onClick={() =>
            c.commit(
              items
                ? { type: "add", items: selected, source: c.review.source }
                : action,
            )
          }
        >
          {items ? "Take " + selected.length : "Confirm"}
        </button>
      </div>
    </section>
  );
}
