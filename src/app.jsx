import { render } from "preact";
import { useState, useLayoutEffect, useRef } from "preact/hooks";
import {
  Backpack,
  ScrollText,
  Store,
  Map,
  Users,
  BookOpen,
  Phone,
  Heart,
  Swords,
  Dices,
  Settings,
  Compass,
  Plus,
  Undo2,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Trash2,
  Sparkles,
  Coins,
  Shield,
  Mic,
  Volume2,
  Send,
  Check,
  Star,
  Image,
  Sun,
  Moon,
  MessageCircle,
  Menu,
  RefreshCw,
  Mountain,
  LoaderCircle,
  MapPin,
  Clock,
  CloudSun,
} from "lucide-preact";
import { connect } from "./host.js";
import { modules, metrics, weight } from "./campaign.js";
import { Games, names } from "./games.jsx";
import { Form, Review } from "./forms.jsx";
import { Vista } from "./art.jsx";
import css from "./style.css";
const countLabel = (count, word) =>
  count + " " + word + (count === 1 ? "" : "s");
const glyph = {
  Home: Compass,
  Inventory: Backpack,
  Quests: ScrollText,
  Market: Store,
  Atlas: Map,
  Cast: Users,
  Journal: BookOpen,
  Phone: Phone,
  Hero: Heart,
  Dungeon: Swords,
  Games: Dices,
  Settings: Settings,
  Tools: Menu,
  Scene: CloudSun,
};
const icon = (n) => {
  const Icon = glyph[n];
  return <Icon />;
};
const enabled = (c, key) => !c.state.prefs.hidden.includes(key);
const label = {
  hp: "Health",
  mana: "Mana",
  energy: "Energy",
  hunger: "Fullness",
};
const sceneLine = (x) =>
  [x.date, x.time, x.weather, x.occasion].filter(Boolean).join(" · ");
function Meter({ name, value, tone }) {
  return (
    <div class={"meter " + tone}>
      <div class="line">
        <span>{name}</span>
        <b>{value}</b>
      </div>
      <div>
        <i style={{ width: value + "%" }} />
      </div>
    </div>
  );
}
function AI({ c, task, children, m, need = false }) {
  return (
    <button
      disabled={!!c.busy || (need && !c.latest)}
      onClick={() => c.ai(task, m)}
    >
      <Sparkles />
      {children}
    </button>
  );
}
function Remove({ c, list, item }) {
  return (
    <button
      aria-label="Remove"
      onClick={() =>
        c.edit("delete", {
          list,
          id: item.id,
          label: item.name || item.title || "entry",
        })
      }
    >
      <Trash2 />
    </button>
  );
}
function Edit({ c, kind, value }) {
  return (
    <button aria-label="Edit" onClick={() => c.edit(kind, value)}>
      <PenLine />
    </button>
  );
}
function Draft({ c, text }) {
  return (
    <button onClick={() => c.stage(text)}>
      <Send />
      Draft
    </button>
  );
}
function New({ c, kind, children, value }) {
  return (
    <button class="primary" onClick={() => c.edit(kind, value)}>
      <Plus />
      {children}
    </button>
  );
}
function Empty({ children }) {
  return <p class="empty">{children}</p>;
}
function Tools({ c }) {
  const s = c.state;
  const detail = {
    Inventory: countLabel(s.bag.length, "item"),
    Quests: s.quests.filter((q) => q.status === "active").length + " active",
    Market: countLabel(s.vendors.length, "shop"),
    Atlas: countLabel(s.places.length, "place"),
    Dungeon: s.run ? "Floor " + s.run.floor : "Dream trial",
    Cast: s.cast.length === 1 ? "1 person" : s.cast.length + " people",
    Hero: "Level " + (1 + Math.floor(s.hero.xp / 100)),
    Journal: s.notes.length === 1 ? "1 entry" : s.notes.length + " entries",
    Phone: countLabel(s.threads.length, "chat"),
    Games: names.length + " games",
    Scene: countLabel(s.cards.length, "scene"),
  };
  return (
    <div class="grid">
      {["Scene", ...modules]
        .filter((n) => enabled(c, n))
        .map((n) => (
          <button class="tile" onClick={() => c.go(n)}>
            {icon(n)}
            <span>
              {n}
              <small>{detail[n]}</small>
            </span>
          </button>
        ))}
    </div>
  );
}
function Home({ c }) {
  const s = c.state,
    x = s.scene,
    q = s.quests.find((q) => q.status === "active"),
    night = /night|evening|midnight|dusk|\b(2[0-3]|0[0-4]):/i.test(x.time);
  return (
    <>
      <button class="cover" onClick={() => c.go("Scene")}>
        <Vista night={night} weather={x.weather} />
        <span class="ribbon">
          {night ? <Moon /> : <Sun />}
          {x.time || "Current scene"}
        </span>
        <span class="legend">
          <strong>{x.location || c.card.name || "Your adventure"}</strong>
          <small>
            {[x.date, x.weather, x.present].filter(Boolean).join(" · ") ||
              "Set location, weather and cast"}{" "}
            <ChevronRight />
          </small>
        </span>
      </button>
      {enabled(c, "Hero") && (
        <button class="health" onClick={() => c.go("Hero")}>
          <Meter name="Health" value={s.hero.hp} tone="hp" />
          <Meter name="Mana" value={s.hero.mana} tone="mana" />
          <Meter name="Energy" value={s.hero.energy} tone="energy" />
        </button>
      )}
      {enabled(c, "Journal") &&
        x.date &&
        s.notes
          .filter(
            (n) => ["Reminder", "Event"].includes(n.kind) && n.date === x.date,
          )
          .map((n) => (
            <button class="focus" onClick={() => c.edit("note", n)}>
              <Clock />
              <span>
                <small>
                  {n.kind} · {x.date}
                </small>
                {n.title}
              </span>
              <ChevronRight />
            </button>
          ))}
      {q && enabled(c, "Quests") && (
        <button class="focus" onClick={() => c.go("Quests")}>
          <ScrollText />
          <span>
            <small>Active quest</small>
            {q.name}
          </span>
          <ChevronRight />
        </button>
      )}
      <div class="line">
        <h3>Campaign</h3>
        <span class="muted">
          <Coins /> {s.coins} gold
        </span>
      </div>
      <Tools c={c} />
      {!s.revision && (
        <p>
          Manual play is ready. Sparkle actions use your Lumiverse model. New
          replies are analyzed only if you turn it on in Settings.
        </p>
      )}
      {!!s.log.length && (
        <>
          <h3>Recent activity</h3>
          {s.log.slice(0, 6).map((l) => (
            <p class="log">{l}</p>
          ))}
        </>
      )}
    </>
  );
}
function Scene({ c }) {
  const { scene: x, cards, art } = c.state;
  const current = c.turns.find((t) => t.id === c.focus) || c.latest;
  return (
    <>
      <section class="panel">
        <div class="line">
          <h2>{x.location || "Current scene"}</h2>
          <Edit c={c} kind="scene" />
        </div>
        <p>
          {sceneLine(x) ||
            "Add a time, weather and special date, or read them from a reply."}
        </p>
        {x.present && <p>Present · {x.present}</p>}
        {x.mood && <p>{x.mood}</p>}
        {x.fields?.map((f) => (
          <p>
            {f.name} · {f.value}
          </p>
        ))}
        <button onClick={() => c.edit("image")}>
          <Image />
          Create illustration
        </button>
      </section>
      {current ? (
        <section class="panel">
          <small>Selected reply</small>
          <p>{current.content.slice(-380)}</p>
          <div class="actions">
            <AI c={c} task="scene" m={current}>
              Read scene
            </AI>
            {enabled(c, "Inventory") && (
              <AI c={c} task="loot" m={current}>
                Find loot
              </AI>
            )}
            <AI c={c} task="thought" m={current}>
              Thought
            </AI>
            <AI c={c} task="living" m={current}>
              Cast dialogue
            </AI>
          </div>
          {c.focus && (
            <button
              onClick={() => {
                c.focus = null;
                c.changed();
              }}
            >
              Use latest reply
            </button>
          )}
        </section>
      ) : (
        <Empty>Open a chat with a character reply to analyze it.</Empty>
      )}
      {cards.map((r) => (
        <section class="panel">
          <div class="line">
            <h3>{r.scene.location || "Scene record"}</h3>
            <Remove c={c} list="cards" item={r} />
          </div>
          <p>{sceneLine(r.scene)}</p>
          <p>{r.text}</p>
          {r.thought && <blockquote>{r.thought}</blockquote>}
          {r.ambient && (
            <>
              <p>{r.ambient}</p>
              <Draft c={c} text={r.ambient} />
            </>
          )}
        </section>
      ))}
      {art.map((a) => (
        <section class="panel">
          <img alt={a.name} src={a.url} />
          <div class="line">
            <small>{a.name}</small>
            <Remove c={c} list="art" item={a} />
          </div>
        </section>
      ))}
    </>
  );
}
function Hero({ c }) {
  const { hero: h, roll } = c.state;
  return (
    <>
      <section class="panel">
        <div class="line">
          <h2>
            Level {Math.floor(h.xp / 100) + 1} · {h.xp} XP
          </h2>
          <Edit c={c} kind="hero" />
        </div>
        <div class="grid">
          {metrics.map((k) => (
            <Meter name={label[k]} value={h[k]} tone={k} />
          ))}
        </div>
        <div class="actions">
          <button onClick={() => c.commit({ type: "rest" })}>
            <Moon />
            Rest
          </button>
          <button onClick={() => c.commit({ type: "tick" })}>
            <Clock />
            Next turn
          </button>
        </div>
        {h.effects.map((e) => (
          <p>
            {e.name} · {e.turns} turns left
          </p>
        ))}
        <New c={c} kind="effect">
          Effect
        </New>
      </section>
      <div class="line">
        <h3>Skills</h3>
        <New c={c} kind="skill">
          Learn
        </New>
      </div>
      {h.skills.map((k) => (
        <div class="line">
          <button onClick={() => c.commit({ type: "roll", id: k.id })}>
            <Dices />
            {k.name} · {k.cost} MP
          </button>
          <Edit c={c} kind="skill" value={k} />
        </div>
      ))}
      <section class="panel">
        <h3>Dice</h3>
        <div class="actions">
          {[4, 6, 8, 10, 12, 20, 100].map((n) => (
            <button onClick={() => c.commit({ type: "roll", faces: n })}>
              d{n}
            </button>
          ))}
        </div>
        {roll && (
          <div class="line">
            <h2>
              {roll.value} {roll.bonus ? " + (" + roll.bonus + ")" : ""} ={" "}
              {roll.total}
            </h2>
            <Draft
              c={c}
              text={
                "I rolled " + roll.total + " on a d" + roll.faces + " check."
              }
            />
          </div>
        )}
      </section>
    </>
  );
}
function Inventory({ c }) {
  const [query, setQuery] = useState("");
  const s = c.state;
  return (
    <>
      <div class="line">
        <strong>
          {weight(s)} / {s.capacity} kg
        </strong>
        <span class="muted">
          <Coins />
          {s.coins}
        </span>
      </div>
      <div class="actions">
        <New c={c} kind="add">
          Item
        </New>
        <AI c={c} task="starter">
          Starting gear
        </AI>
        <AI c={c} task="loot" need>
          Loot
        </AI>
        <button disabled={s.bag.length < 2} onClick={() => c.edit("craft")}>
          Craft
        </button>
      </div>
      {s.bag.length === 0 && (
        <Empty>
          Your pack is empty. Add items by hand or look for loot in a character
          reply.
        </Empty>
      )}
      {(s.bag.length >= 5 || query) && (
        <input
          type="search"
          aria-label="Search inventory"
          value={query}
          placeholder="Find an item or type"
          onInput={(e) => setQuery(e.target.value)}
        />
      )}
      {s.bag
        .filter((i) =>
          [i.name, i.kind, i.slot]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .map((i) => {
          const act = (action) => () =>
            c.commit({ type: "gear", id: i.id, action });
          return (
            <section class="panel" key={i.id}>
              <div class="line">
                <h3>
                  {i.equipped && <Shield />} {i.name}
                </h3>
                <small>{i.weight} kg</small>
                <Edit c={c} kind="add" value={i} />
              </div>
              <small>
                {i.kind} · Power {i.power} · {i.price} gold
              </small>
              {i.detail && <p>{i.detail}</p>}
              {i.kind === "Gear" && (
                <Meter
                  name={i.slot || "Weapon"}
                  value={i.condition}
                  tone="energy"
                />
              )}
              <div class="actions">
                {i.kind === "Gear" && (
                  <button onClick={act("equip")}>
                    {i.equipped ? "Unequip" : "Equip"}
                  </button>
                )}
                <button onClick={act("use")}>Use & draft</button>
                {i.condition < 100 && (
                  <button onClick={act("repair")}>
                    Repair · {Math.ceil((100 - i.condition) / 10)}
                  </button>
                )}
                <button onClick={act("sell")}>
                  Sell · {Math.floor((i.price * i.condition) / 200)}
                </button>
              </div>
            </section>
          );
        })}
    </>
  );
}
function Quests({ c }) {
  return (
    <>
      <div class="actions">
        <New c={c} kind="quest">
          Quest
        </New>
        <AI c={c} task="quest">
          Find event
        </AI>
      </div>
      {!c.state.quests.length && (
        <Empty>
          Add an objective or ask your model for an event. Complete a quest to
          collect gold and XP.
        </Empty>
      )}
      {c.state.quests
        .slice()
        .reverse()
        .map((q) => (
          <section class="panel">
            <div class="line">
              <small>
                {q.status} · {q.reward} gold
              </small>
              <Remove c={c} item={q} list="quests" />
            </div>
            <h3>{q.name}</h3>
            <p>{q.detail}</p>
            {q.status !== "complete" && (
              <button onClick={() => c.commit({ type: "advance", id: q.id })}>
                <Check />
                {q.status === "active" ? "Complete" : "Accept & draft"}
              </button>
            )}
          </section>
        ))}
    </>
  );
}
function Market({ c }) {
  const s = c.state;
  return (
    <>
      <div class="actions">
        <New c={c} kind="vendor">
          Merchant
        </New>
        <AI c={c} task="vendor">
          Generate store
        </AI>
      </div>
      <p>{s.coins} gold · Sell, craft and repair in Inventory.</p>
      {s.vendors.map((v) => (
        <section class="panel">
          <div class="line">
            <h2>{v.name}</h2>
            <Remove c={c} list="vendors" item={v} />
          </div>
          {v.wares.map((i) => (
            <div class="line row">
              <span>
                {i.name}
                <small>
                  {i.kind} · {i.weight} kg
                </small>
              </span>
              <button
                onClick={() => c.commit({ type: "buy", id: v.id, other: i.id })}
              >
                Buy · {i.price}
              </button>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
function Atlas({ c }) {
  const places = c.state.places;
  return (
    <>
      <div class="actions">
        <New c={c} kind="place">
          Place
        </New>
        <AI c={c} task="place">
          Explore
        </AI>
      </div>
      {!places.length && (
        <Empty>
          Map a room, district or region. Add a key item to lock the route.
          Traveling advances one turn.
        </Empty>
      )}
      {[...new Set(places.map((p) => p.region))].map((region) => (
        <>
          <h3>
            <Mountain />
            {region || "Local area"}
          </h3>
          {places
            .filter((a) => a.region === region)
            .map((p) => (
              <section class="panel">
                <div class="line">
                  <strong>
                    {[p.area, p.name].filter(Boolean).join(" / ")}
                  </strong>
                  <Edit c={c} kind="place" value={p} />
                </div>
                <p>{p.detail}</p>
                <small>
                  {p.present} {p.key && " · Needs " + p.key}
                </small>
                <div class="line">
                  <button
                    onClick={() => c.commit({ type: "travel", id: p.id })}
                  >
                    <MapPin />
                    Travel & draft
                  </button>
                  <Remove c={c} list="places" item={p} />
                </div>
              </section>
            ))}
        </>
      ))}
    </>
  );
}
function Dungeon({ c }) {
  const { run: r, hero: h } = c.state;
  return (
    <>
      <Vista night />
      <section class="panel">
        <h2>
          {r ? "Floor " + r.floor + " · " + r.enemy : "The dreaming vault"}
        </h2>
        {r ? (
          <p>
            Enemy HP {r.hp} · Unbanked gold {r.purse}
          </p>
        ) : (
          <p>
            Fight for gold and XP. Escape to keep your purse. Defeat costs
            unbanked gold. Combat wears down equipped gear.
          </p>
        )}
        <div class="grid">
          <Meter name="Health" value={h.hp} tone="hp" />
          <Meter name="Mana" value={h.mana} tone="mana" />
        </div>
        <div class="actions">
          {(r ? ["strike", "guard", "spell", "leave"] : ["enter"]).map(
            (move) => (
              <button onClick={() => c.commit({ type: "dungeon", move })}>
                {
                  {
                    strike: "Strike",
                    spell: "Spell · 12 MP",
                    guard: "Guard",
                    leave: "Escape",
                    enter: "Enter dungeon",
                  }[move]
                }
              </button>
            ),
          )}
        </div>
        <p>{c.state.log[0]}</p>
      </section>
    </>
  );
}
function Cast({ c }) {
  return (
    <>
      <div class="actions">
        <New c={c} kind="cast">
          Character
        </New>
        <AI c={c} task="cast">
          Read card
        </AI>
      </div>
      {!c.state.cast.length && (
        <Empty>
          Build character profiles with personal stats, relationships and acting
          notes.
        </Empty>
      )}
      {c.state.cast.map((p) => (
        <section class="panel">
          <div class="line">
            <h2>{p.name}</h2>
            <Edit c={c} kind="cast" value={p} />
          </div>
          <small>
            {[p.role, p.place, p.status].filter(Boolean).join(" · ")}
          </small>
          <Meter name="Bond" value={p.bond} tone="hp" />
          {p.stats.map((t) => (
            <Meter name={t.name} value={t.value} tone="mana" />
          ))}
          <p>{p.lens}</p>
          <div class="line">
            {enabled(c, "Phone") && (
              <button
                onClick={() => {
                  c.go("Phone");
                  c.edit("thread", { name: p.name, members: p.name });
                }}
              >
                <Phone />
                New chat
              </button>
            )}
            <Remove c={c} list="cast" item={p} />
          </div>
        </section>
      ))}
    </>
  );
}
function Journal({ c }) {
  const [search, set] = useState("");
  return (
    <>
      <div class="actions">
        <New c={c} kind="note">
          Entry
        </New>
        <AI c={c} task="diary" need>
          Recap
        </AI>
        <button
          disabled={!!c.busy || !c.turns.length}
          onClick={() => c.edit("range")}
        >
          <Sparkles />
          Arc
        </button>
      </div>
      <input
        type="search"
        placeholder="Search entries"
        aria-label="Search entries"
        value={search}
        onInput={(e) => set(e.target.value)}
      />
      {!c.state.notes.length && (
        <Empty>
          Keep memories, reminders and special dates here. Pin an entry to
          include it in future prompts.
        </Empty>
      )}
      {c.state.notes
        .slice()
        .reverse()
        .filter((x) =>
          [x.title, x.body, x.kind, x.date]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .map((n) => (
          <section class="panel">
            <div class="line">
              <small>
                {n.pinned && <Star />} {n.kind}
                {n.folded ? " · Folded" : ""} · {n.date}
              </small>
              <Edit c={c} kind="note" value={n} />
            </div>
            <h3>{n.title}</h3>
            <p>{n.body}</p>
            <div class="line">
              <Draft c={c} text={n.body} />
              <Remove c={c} list="notes" item={n} />
            </div>
          </section>
        ))}
    </>
  );
}
function Messenger({ c }) {
  const [body, set] = useState("");
  const bottom = useRef();
  const [count, more] = useState(40);
  const t = c.state.threads.find((x) => x.id === c.thread);
  useLayoutEffect(() => {
    if (t && bottom.current) {
      const elm = bottom.current.closest("main");
      elm.scrollTop = elm.scrollHeight;
    }
  }, [t?.id, t?.messages.length]);
  if (!t)
    return (
      <>
        <New c={c} kind="thread">
          Contact or group
        </New>
        <p>
          Threads are private to this chat. Use Reply to ask your model to speak
          as a contact.
        </p>
        {c.state.threads.map((a) => (
          <div class="line panel contact">
            <button
              onClick={() => {
                c.thread = a.id;
                more(40);
                c.changed();
              }}
            >
              <MessageCircle />
              {a.name}
            </button>
            <Remove c={c} list="threads" item={a} />
          </div>
        ))}
      </>
    );
  return (
    <>
      <div class="line">
        <button
          onClick={() => {
            c.thread = null;
            set("");
            c.changed();
          }}
        >
          <ChevronLeft />
          Threads
        </button>
        <h3>{t.name}</h3>
        <Edit c={c} kind="thread" value={t} />
      </div>
      <small>{[t.members, t.topic].filter(Boolean).join(" · ")}</small>
      {count < t.messages.length && (
        <button onClick={() => more((i) => i + 40)}>Earlier messages</button>
      )}
      {t.messages.slice(-count).map((m) => (
        <section class={"bubble " + (m.from === "You" ? "mine" : "")}>
          <small>{m.from}</small>
          <p>{m.text}</p>
          <div class="actions">
            <button
              aria-label="React"
              onClick={() => c.commit({ type: "react", id: t.id, other: m.id })}
            >
              <Heart fill={m.liked ? "currentColor" : "none"} />
            </button>
            <Edit
              c={c}
              kind="editText"
              value={{ id: t.id, other: m.id, body: m.text }}
            />
            <button aria-label="Listen" onClick={() => c.speak(m.text)}>
              <Volume2 />
            </button>
          </div>
        </section>
      ))}
      <textarea
        ref={bottom}
        aria-label="Message"
        placeholder="Write a message…"
        value={body}
        onInput={(e) => set(e.target.value)}
      />
      <div class="actions">
        <button
          aria-label="Dictate"
          onClick={() => c.dictate((s) => set((prev) => prev + " " + s))}
        >
          {c.listening ? "Stop" : <Mic />}
        </button>
        <button
          class="primary"
          disabled={!body.trim() || c.busy}
          onClick={() =>
            c.commit({ type: "text", id: t.id, from: "You", body }, () =>
              set(""),
            )
          }
        >
          Send
        </button>
        <AI c={c} task="phone">
          Reply
        </AI>
      </div>
    </>
  );
}
const routes = {
  Home,
  Inventory,
  Quests,
  Hero,
  Scene,
  Market,
  Atlas,
  Dungeon,
  Cast,
  Journal,
  Phone: Messenger,
  Games,
  Tools,
};
function Suite({ c }) {
  const page = c.form ? "form" : c.review ? "review" : c.route;
  const scroller = useRef();
  useLayoutEffect(() => {
    if (scroller.current)
      scroller.current.scrollTop =
        c.route === "Phone" && c.thread && !c.form
          ? scroller.current.scrollHeight
          : 0;
  }, [page, c.chat, c.thread]);
  if (!c.chat)
    return <Empty>Open a character chat to start your campaign.</Empty>;
  if (!c.state)
    return (
      <section class="panel">
        <h2>Tavern RPG</h2>
        <p>{c.error || "Opening your campaign…"}</p>
        {c.error && (
          <button onClick={c.reload}>
            <RefreshCw /> Retry
          </button>
        )}
      </section>
    );
  const View = routes[c.route] || Home;
  return (
    <div class="book">
      <header>
        {c.route === "Home" ? (
          <span class="brand">
            <Compass />
          </span>
        ) : (
          <button aria-label="Home" onClick={() => c.go("Home")}>
            <ChevronLeft />
          </button>
        )}
        <div>
          <small>
            {c.route === "Home" ? "Tavern RPG" : c.card.name || "Tavern RPG"}
          </small>
          <strong>{c.route === "Home" ? "Field journal" : c.route}</strong>
        </div>
        {c.undo && (
          <button
            title="Undo last save"
            aria-label="Undo"
            disabled={!!c.busy}
            onClick={() => c.commit({ type: "undo" })}
          >
            <Undo2 />
          </button>
        )}
        <button
          title="Settings"
          disabled={!!c.busy}
          aria-label="Settings"
          onClick={() => c.edit("settings")}
        >
          <Settings />
        </button>
      </header>
      {(c.busy || c.notice || c.error || c.buffer) && (
        <aside class={c.error ? "issue" : ""} role="status">
          {c.busy ? (
            <>
              <LoaderCircle />
              {c.busy}
            </>
          ) : (
            c.error || c.notice
          )}
          {c.buffer && (
            <button onClick={() => c.stage(c.buffer)}>Retry draft</button>
          )}
          {c.error && (
            <button
              onClick={() => {
                c.error = "";
                c.changed();
              }}
            >
              Dismiss
            </button>
          )}
        </aside>
      )}
      <main ref={scroller}>
        {c.form ? (
          <Form c={c} key={c.form.kind} />
        ) : c.review ? (
          <Review c={c} key={c.review.task} />
        ) : (
          <View c={c} />
        )}
      </main>
      <nav>
        {["Home", "Inventory", "Scene", "Journal", "Tools"]
          .filter((n) => enabled(c, n))
          .map((n) => (
            <button
              class={c.route === n && !c.form ? "here" : ""}
              onClick={() => {
                c.focus = null;
                c.go(n);
              }}
            >
              {icon(n)}
              <span>{n === "Inventory" ? "Pack" : n}</span>
            </button>
          ))}
      </nav>
    </div>
  );
}
function Inline({ c, m, open }) {
  const record = c.state.cards.find(
    (a) => a.message === m.id && a.text === m.content.slice(-700).trim(),
  );
  const x = record?.scene;
  return (
    <div class="inline">
      {x && (
        <div class="scene">
          <b>{x.location}</b> {sceneLine(x)} {x.present && " · " + x.present}
          {x.fields?.map((f) => (
            <small>
              {f.name} · {f.value}
            </small>
          ))}
          {enabled(c, "Cast") &&
            record.people?.map((p) => (
              <Meter
                name={[p.name, p.status, "Bond"].filter(Boolean).join(" · ")}
                value={p.bond}
                tone="hp"
              />
            ))}
          {record.thought && (
            <details>
              <summary>Inner thought</summary>
              {record.thought}
            </details>
          )}
          {record.ambient && <p>{record.ambient}</p>}
        </div>
      )}
      <div class="actions">
        <button onClick={() => open(m)}>
          <Compass />
          Scene
        </button>
        {enabled(c, "Inventory") && (
          <button
            onClick={() => {
              open(m);
              c.ai("loot", m);
            }}
          >
            <Backpack />
            Loot
          </button>
        )}
      </div>
    </div>
  );
}
function surface(el, style) {
  const host = document.createElement("div");
  host.style.cssText = "width:100%;min-width:0";
  el.append(host);
  const shadow = host.attachShadow({ mode: "open" }),
    sheet = document.createElement("style"),
    body = document.createElement("div");
  sheet.textContent = style;
  shadow.append(sheet, body);
  return {
    body,
    dispose() {
      render(null, body);
      host.remove();
    },
  };
}
export function setup(ctx) {
  const iconSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5Z"/></svg>';
  const tab = ctx.ui.registerDrawerTab({
    id: "tavern_rpg",
    title: "Tavern RPG Suite",
    shortName: "RPG",
    keywords: ["inventory", "quests", "journal", "games"],
    iconSvg,
  });
  const view = surface(tab.root, css);
  const cleanups = [];
  const entry = document.createElement("button");
  entry.type = "button";
  entry.textContent = "RPG";
  entry.title = "Open Tavern RPG";
  entry.style.cssText =
    "min-width:44px;min-height:44px;border:1px solid currentColor;border-radius:12px;background:transparent;font:600 12px system-ui;color:inherit;touch-action:manipulation;cursor:pointer";
  entry.onclick = () => tab.activate();
  ctx.ui.mount("chat_input_tools_left").append(entry);
  const action = ctx.ui.registerInputBarAction?.({
    id: "open_journal",
    label: "Tavern RPG",
    iconSvg,
  });
  if (action)
    cleanups.push(
      action.onClick(() => tab.activate()),
      () => action.destroy(),
    );
  const viewport = window.visualViewport;
  let frame;
  const fit = () => {
    const top = view.body.getBoundingClientRect().top;
    const bottom = viewport
      ? viewport.offsetTop + viewport.height
      : window.innerHeight;
    if (bottom > top)
      view.body.style.setProperty(
        "--room",
        Math.max(178, Math.floor(bottom - Math.max(0, top) - 10)) + "px",
      );
  };
  function resize() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fit);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(tab.root);
  cleanups.push(tab.onActivate(resize));
  window.addEventListener("resize", resize);
  viewport?.addEventListener("resize", resize);
  viewport?.addEventListener("scroll", resize);
  const host = connect(ctx, (c) => {
    render(<Suite c={c} key={c.chat} />, view.body);
    resize();
  });
  if (ctx.ui.registerDomDecorator)
    cleanups.push(
      ctx.ui.registerDomDecorator({
        mount: "message_body_after",
        render: (root, anchor) => {
          const id = anchor.scope.split(":")[1];
          const row = surface(root, inlineStyle);
          const unwatch = host.watch(() => {
            const c = host.current;
            const m =
              c?.state?.prefs.inline &&
              c.turns.find((t) => t.id === id && t.role === "assistant");
            render(
              m ? (
                <Inline
                  c={c}
                  m={m}
                  open={(turn) => {
                    c.focus = turn.id;
                    c.go("Scene");
                    tab.activate();
                  }}
                />
              ) : null,
              row.body,
            );
          });
          return () => {
            unwatch();
            row.dispose();
          };
        },
      }),
    );
  return () => {
    observer.disconnect();
    window.removeEventListener("resize", resize);
    viewport?.removeEventListener("resize", resize);
    viewport?.removeEventListener("scroll", resize);
    cancelAnimationFrame(frame);
    host.close();
    for (const fn of cleanups) fn?.();
    entry.remove();
    view.dispose();
    tab.destroy();
  };
}
const inlineStyle = `:host{font:13px/1.45 system-ui;color:inherit}.inline{margin:6px 0;overflow-wrap:anywhere}.scene{padding:9px 12px;border-left:2px solid #76bca6;background:#80988f14;border-radius:0 10px 10px 0;margin:8px 0}.actions,.line{display:flex;gap:6px;align-items:center}.line{justify-content:space-between}button{display:flex;align-items:center;gap:5px;min-height:40px;border-radius:9px;border:1px solid #839b9280;background:#80988f12;color:inherit;font:inherit;cursor:pointer;padding:5px 9px}svg{width:15px;height:15px}small{display:block}.meter{max-width:260px;margin:6px 0}.meter>div+div{background:#87979338;height:4px;border-radius:8px}.meter i{display:block;height:100%;border-radius:8px;background:#c38a71}details{padding-block:6px}summary{cursor:pointer}`;
