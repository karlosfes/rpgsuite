import { useState } from "preact/hooks";
import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  HeartPulse,
  Heart,
  UserRound,
  Search,
  Mail,
  Sparkles,
  Brain,
  RotateCw,
  MessageCircle,
  ChevronDown,
  Feather,
  Hand,
  BookOpen,
  ScrollText,
} from "lucide-preact";

function Bar({ name, value }) {
  const bad = /stress|fatigue|fear|anger|anxiety/i.test(name);
  return (
    <div class="stat">
      <div>
        <b>{name}</b>
        <span>{value}/100</span>
      </div>
      <div>
        <i class={bad ? "risk" : ""} style={{ width: value + "%" }} />
      </div>
    </div>
  );
}
function Status({ p, latest, c }) {
  const [tab, select] = useState("Status");
  return (
    <details class="profile" open={latest}>
      <summary>
        <HeartPulse />
        Status · {p.name}
        <ChevronDown />
      </summary>
      <div class="tabs">
        {[
          ["Status", HeartPulse],
          ["Relationship", Heart],
          ["Character", UserRound],
        ].map(([t, Icon]) => (
          <button aria-pressed={tab === t} onClick={() => select(t)}>
            <Icon />
            {t}
          </button>
        ))}
      </div>
      <div class="content">
        {tab === "Status" && (
          <>
            {p.stats?.length ? (
              p.stats.map((t) => <Bar {...t} />)
            ) : (
              <Bar name="Bond" value={p.bond} />
            )}
            <em>{p.status}</em>
          </>
        )}
        {tab === "Relationship" && (
          <>
            <Bar name="Bond" value={p.bond} />
            <em>{p.relationship || "No relationship notes yet."}</em>
          </>
        )}
        {tab === "Character" && (
          <>
            <b>{[p.name, p.role].filter(Boolean).join(" · ")}</b>
            <p>{[p.outfit, p.place].filter(Boolean).join(" · ")}</p>
            <em>{p.status}</em>
          </>
        )}
        {latest && c.state.prefs.auto && (
          <button
            class="redo"
            disabled={c.reading || !!c.busy}
            onClick={() => c.analyze()}
          >
            <RotateCw />
            Recalculate
          </button>
        )}
      </div>
    </details>
  );
}
function SceneCard({ x, open, m }) {
  return (
    <details class="scene">
      <summary>
        <b>Scene Card</b>
        <span>{[x.date, x.time, x.location].filter(Boolean).join(" · ")}</span>
        <ChevronDown />
      </summary>

      {[
        [
          CalendarDays,
          [x.date, x.weather, x.occasion].filter(Boolean).join("  |  "),
        ],
        [Clock, x.time],
        [MapPin, x.location],
        [Users, x.present],
        [Heart, x.mood],
      ].map(([Icon, v]) =>
        v ? (
          <div class="field">
            <Icon />
            {v}
          </div>
        ) : null,
      )}
      {x.fields
        ?.filter((f) => f.value)
        .map((f) => (
          <div class="field">
            <BookOpen />
            <span>
              <b>{f.name}</b> · {f.value}
            </span>
          </div>
        ))}
      <button class="sceneEdit" onClick={() => open(m)}>
        <Feather />
        Open scene
      </button>
    </details>
  );
}
export function Findings({ c, record }) {
  return record.loot?.map((i) => (
    <button
      class="find"
      disabled={!!c.busy || c.reading}
      onClick={() => c.commit({ type: "pickup", id: record.id, other: i.id })}
    >
      <Hand />
      Take {i.name} · {i.weight} kg
    </button>
  ));
}
export function Inline({ c, m, open, before }) {
  const s = c.state,
    visible = (n) => !s.prefs.hidden.includes(n);
  const latest = m.id === c.latest?.id;
  const record = s.cards.find(
    (a) => a.message === m.id && a.text === m.content.slice(-700).trim(),
  );
  const x = record?.scene,
    h = record?.vitals,
    letter = s.quests.find((q) => q.id === record?.letter);
  if (before)
    return x && Object.values(x).some((v) => typeof v === "string" && v) ? (
      <SceneCard x={x} open={open} m={m} />
    ) : null;
  return (
    <div class="inline">
      {record?.ambient && visible("Cast") && (
        <div class="whisper">
          <MessageCircle />
          {record.ambient}
        </div>
      )}
      {record?.thought && (
        <details class="thought">
          <summary>
            <Brain />
            Inner thought
            <ChevronDown />
          </summary>
          <em>{record.thought}</em>
        </details>
      )}
      {visible("Cast") &&
        record?.people?.map((p, i) => (
          <Status key={p.name} p={p} latest={latest && i === 0} c={c} />
        ))}
      {h && visible("Hero") && (
        <div class="vitals">
          <HeartPulse />
          HP {h.hp} <span>MP {h.mana}</span> Energy {h.energy}{" "}
          <span>Satiety {h.hunger}</span> XP {h.xp}
        </div>
      )}
      {record?.changes?.length > 0 && (
        <details class="changes">
          <summary>
            <ScrollText />
            Turn log · {record.changes.length}{" "}
            {record.changes.length === 1 ? "change" : "changes"}
            <ChevronDown />
          </summary>
          {record.changes.map((l) => (
            <div>{l}</div>
          ))}
        </details>
      )}
      {letter && visible("Quests") && (
        <button class="letter" onClick={() => open(m, "Quests")}>
          <Mail />
          {letter.status === "offered" ? "New letter" : letter.status} ·{" "}
          {letter.name}
        </button>
      )}
      {visible("Inventory") && record?.loot?.length > 0 && (
        <div class="actions">
          <Findings c={c} record={record} />
        </div>
      )}
      {latest && c.reading && (
        <small role="status">Reading the latest turn…</small>
      )}
      {latest && c.retry && (
        <button class="warn" onClick={() => open(m, "Home")}>
          {c.error || "RPG update needs attention"} · Open
        </button>
      )}
      <div class="actions">
        <button onClick={() => open(m)}>
          <CalendarDays />
          Scene
        </button>
        {visible("Inventory") && (
          <button
            disabled={!!c.busy || c.reading}
            onClick={() => {
              open(m);
              c.ai("loot", m);
            }}
          >
            <Search />
            Loot
          </button>
        )}
        {latest && !s.prefs.auto && (
          <button onClick={() => open(m, "Home")}>
            <Sparkles />
            Auto RPG
          </button>
        )}
        {latest && s.prefs.auto && !record?.auto && (
          <button
            disabled={c.reading || !!c.busy}
            onClick={() => c.analyze(m.id)}
          >
            <Sparkles />
            Analyze turn
          </button>
        )}
      </div>
    </div>
  );
}
