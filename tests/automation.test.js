import test from "node:test";
import assert from "node:assert/strict";
import { fresh, apply } from "../src/campaign.js";
import { plan, turn, instructions, rules } from "../src/automation.js";
import { install, context } from "../src/backend.js";
import { watchTurns, manualSave } from "../src/turns.js";
const target = { id: "t1", role: "assistant", content: "Isla hands me a key." };
const outcome = {
  scene: {
    location: "Gate",
    present: "Isla",
    date: "Friday",
    fields: [{ name: "Goal", value: "Escape" }],
  },
  people: [
    {
      name: "Isla",
      relationship: "Acquaintance",
      stats: [{ name: "Trust", value: 61 }],
      bond: 58,
    },
  ],
  vitals: {
    hp_delta: -12,
    xp_delta: 90,
    mana_delta: -8,
    fatigue_delta: 8,
    add_effects: [{ name: "Cold", turns: 2, kind: "debuff" }],
  },
  enemies: [{ name: "Guard", hp: 50, maxHp: 65 }],
  loot: [{ name: "Bolt" }, { name: "Key" }],
  received: [{ name: "Key" }, { name: "key" }],
  quest: {
    explicit: true,
    name: "Escape",
    detail: "Climb the gate",
    reward: 15,
  },
  place: { name: "Gate" },
  vendor: { name: "Al", wares: [{ name: "Cloak" }] },
  ambient: "Al: Hello",
  thought: "I must get out",
  diary: { title: "My day", body: "We met a guard." },
};
function setup() {
  const s = fresh();
  s.prefs.auto = true;
  s.prefs.trackers = ["Goal"];
  s.prefs.rules = { eventMin: 2, eventMax: 2, diaryEvery: 2 };
  return s;
}
const next = (s, n, data) => turn(s, { ...target, id: "t" + n }, data);
test("one reply produces a scene, actor stats, effects, merchant, location and exactly one letter", () => {
  const initial = setup();
  let s = turn(initial, target, outcome);
  assert.equal(s.revision, 1);
  assert.equal(initial.revision, 0);
  assert.equal(s.hero.hp, 88);
  assert.equal(s.hero.xp, 50);
  assert.equal(s.hero.energy, 92);
  assert.equal(s.hero.mana, 92);
  assert.equal(s.hero.effects[0].turns, 2);
  assert.equal(s.hero.enemies[0].hp, 50);
  assert.equal(s.scene.fields[0].value, "Escape");
  assert.equal(s.cards[0].people[0].relationship, "Acquaintance");
  assert.equal(s.cast[0].stats[0].value, 61);
  assert.equal(s.bag.length, 1);
  assert.equal(s.cards[0].loot.length, 1);
  assert.equal(s.vendors[1].wares[0].name, "Cloak");
  assert.equal(s.quests.length, 1);
  assert.equal(s.notes.length, 0);
  const pickup = {
    type: "pickup",
    id: s.cards[0].id,
    other: s.cards[0].loot[0].id,
  };
  s = apply(s, pickup).s;
  assert.equal(s.bag.length, 2);
  assert.throws(() => apply(s, pickup));
  const advance = { type: "advance", id: s.quests[0].id };
  s = apply(s, advance).s;
  s = next(s, 2, {
    ...outcome,
    vitals: {},
    progress: { name: "Escape", detail: "Safe", ready: true },
    enemies: [{ name: "Guard", hp: 0 }],
  });
  assert.equal(s.quests.length, 1);
  assert.equal(s.quests[0].ready, true);
  assert.equal(s.coins, 25);
  assert.equal(s.hero.effects[0].turns, 1);
  assert.equal(s.places.length, 1);
  assert.equal(s.bag.length, 2);
  assert.equal(s.notes[0].title, "My day");
  assert.equal(s.vendors.length, 2);
  assert.equal(s.hero.enemies.length, 0);
  s = next(s, 3, { unchanged: true });
  assert.equal(s.hero.hunger, 95);
  assert.equal(s.hero.effects.length, 0);
  s = apply(s, advance).s;
  assert.equal(s.coins, 40);
  assert.throws(() => apply(s, advance));
});
test("random quest intervals, expiry and custom rates", () => {
  const start = setup();
  start.prefs.rules.eventMax = 4;
  assert.equal(plan(start, () => 0.98).remaining, 3);
  start.prefs.rules.eventMax = 2;
  const quest = { name: "Post", detail: "Deliver" };
  let s = next(start, 1, { quest });
  assert.equal(s.quests.length, 0);
  assert.match(instructions(s, plan(s)), /letter is due/);
  s = next(s, 2, { quest });
  assert.equal(s.quests.length, 1);
  const decline = { type: "decline", id: s.quests[0].id };
  s = apply(s, decline).s;
  assert.equal(s.quests[0].status, "declined");
  assert.throws(() => apply(s, { ...decline, type: "advance" }));
  assert.equal(plan(s).remaining, 1);
});
test("armor, wear, satiety and disabled features are resolved locally", () => {
  const start = setup();
  start.hero.hunger = 2;
  start.prefs.rules.hungerEvery = 1;
  start.bag = [
    {
      id: "coat",
      name: "Coat",
      slot: "Body",
      condition: 3,
      equipped: true,
      power: 16,
      weight: 0,
    },
  ];
  const s = turn(start, target, {
    ...outcome,
    wear: [{ name: "Coat", loss: 8 }],
  });
  assert.equal(s.hero.hp, 90);
  assert.equal(s.bag[0].condition, 0);
  assert.equal(s.bag[0].equipped, false);
  start.prefs.hidden = [
    "Inventory",
    "Hero",
    "Quests",
    "Cast",
    "Atlas",
    "Journal",
    "Market",
  ];
  const filtered = turn(start, target, outcome);
  assert.deepEqual(filtered.hero, start.hero);
  assert.equal(filtered.cast.length, 0);
  assert.equal(filtered.quests.length, 0);
  assert.equal(filtered.bag.length, 1);
  assert.equal(filtered.places.length, 0);
  assert.equal(filtered.vendors.length, 1);
  assert.equal(filtered.scene.location, "Gate");
});
test("automatic phone updates require opt-in and do not forward message history", () => {
  const s = setup();
  s.threads = [
    { name: "Isla", id: "c", messages: [{ text: "private words" }] },
  ];
  assert.ok(!rules(s.prefs).enabled.includes("phone"));
  s.prefs.rules = { enabled: ["phone"], phoneEvery: 1 };
  assert.doesNotMatch(instructions(s, plan(s)) + context(s), /private words/);
  const after = turn(s, target, {
    incoming: { name: "Isla", body: "Where are you?" },
  });
  assert.equal(after.threads[0].messages.length, 2);
  assert.equal(after.threads[0].unread, true);
  assert.doesNotMatch(context(after), /Where are you/);
});
function worker() {
  let record = { state: setup(), previous: null },
    rows = [target],
    count = 0,
    respond = () => JSON.stringify(outcome);
  const replies = [];
  const api = {
    chat: { getMessages: async () => rows },
    chats: { get: (id) => ({ id }) },
    userStorage: {
      setJson: async (_, value) => (record = structuredClone(value)),
    },
    sendToFrontend: (p) => replies.push(p),
    generate: {
      quiet: async () => {
        count++;
        return { content: await respond() };
      },
    },
  };
  const runner = watchTurns(api, {
    read: async () => structuredClone(record),
    context,
    jsonAnswer: JSON.parse,
    exclusive: (_, fn) => fn(),
    path: (id) => id,
  });
  return {
    get count() {
      return count;
    },
    get s() {
      return record.state;
    },
    run: (event = "GENERATION_ENDED") =>
      runner.enqueue("me", "chat", "t1", event),
    set rows(val) {
      rows = val;
    },
    set response(fn) {
      respond = fn;
    },
    manual(p) {
      record = manualSave(record, apply(record.state, p).s, false);
    },
    undo() {
      record = manualSave(
        record,
        { ...record.previous, revision: record.state.revision + 1 },
        true,
      );
    },
    replies,
  };
}
test("duplicate events, swipe, edit and delete restore the last checkpoint only once", async () => {
  const f = worker();
  await Promise.all([f.run(), f.run(), f.run("MESSAGE_EDITED")]);
  assert.equal(f.count, 1);
  assert.equal(f.s.hero.hp, 88);
  f.rows = [{ ...target, content: "The gate is empty." }];
  f.response = () => JSON.stringify({ scene: { location: "Empty gate" } });
  await f.run("MESSAGE_SWIPED");
  assert.equal(f.s.quests.length, 0);
  assert.equal(f.s.bag.length, 0);
  assert.equal(f.s.hero.hp, 100);
  assert.equal(f.s.clock.number, 1);
  f.rows = [{ ...target, content: "Edited" }];
  await f.run("MESSAGE_EDITED");
  assert.equal(f.s.clock.number, 1);
  f.rows = [];
  await f.run("MESSAGE_DELETED");
  assert.equal(f.s.scene.location, "");
  assert.equal(f.s.cards.length, 0);
});
test("manual changes and undo survive delayed replies", async () => {
  const f = worker();
  f.response = () => {
    f.manual({ type: "quest", name: "Existing" });
    return JSON.stringify(outcome);
  };
  await assert.rejects(f.run(), /Campaign changed/);
  assert.equal(f.s.quests.length, 1);
  assert.equal(f.s.hero.hp, 100);
  f.response = () => JSON.stringify(outcome);
  await f.run();
  f.manual({ type: "rest" });
  f.rows = [{ ...target, content: "swipe" }];
  await assert.rejects(f.run("MESSAGE_SWIPED"), /manual changes/);
  f.undo();
  await f.run("MESSAGE_SWIPED");
  assert.equal(f.s.hero.hp, 88);
  f.undo();
  assert.equal(f.s.hero.hp, 100);
  await f.run();
  assert.equal(f.s.hero.hp, 100);
});
test("stale and malformed results never tick a turn", async () => {
  const f = worker();
  f.response = () => "{bad";
  await assert.rejects(f.run());
  f.response = () => JSON.stringify({ bogus: true });
  await assert.rejects(f.run(), /No usable/);
  f.response = () => {
    f.rows = [];
    return JSON.stringify(outcome);
  };
  await f.run();
  assert.equal(f.s.revision, 0);
  assert.equal(f.s.hero.hp, 100);
});

test("starter gear arrives once and a quest item is paid only on success", () => {
  const s = setup();
  const result = turn(s, target, {
    starter: [
      { name: "Boots" },
      { name: "Staff" },
      { name: "Rations" },
      { name: "Extra" },
    ],
    quest: {
      name: "Sail",
      detail: "Find the mast",
      explicit: true,
      reward_item: { name: "Compass", weight: 2 },
    },
  });
  assert.equal(result.bag.length, 3);
  const second = next(result, 2, { starter: [{ name: "Duplicated" }] });
  assert.equal(second.bag.length, 3);
  const advance = { type: "advance", id: second.quests[0].id };
  const accepted = apply(second, advance).s;
  assert.throws(() => apply({ ...accepted, capacity: 3 }, advance), /full/);
  assert.equal(accepted.quests[0].status, "active");
  assert.equal(accepted.coins, 25);
  const complete = apply(accepted, advance).s;
  assert.equal(complete.bag[3].name, "Compass");
  assert.equal(complete.coins, 25);
  assert.throws(() => apply(complete, advance));
});
test("loot found automatically and through the magnifier shares one pickup list", () => {
  const s = turn(setup(), target, outcome);
  const card = s.cards[0];
  assert.equal(card.scanned, true);
  assert.throws(
    () =>
      apply(s, {
        type: "scan",
        message: target.id,
        text: target.content,
        items: [],
      }),
    /already/,
  );
  const claim = { type: "add", items: card.loot, source: card.message };
  const result = apply(s, claim).s;
  assert.equal(result.cards[0].loot.length, 0);
  assert.equal(result.bag.length, 2);
  assert.throws(() => apply(result, claim), /claimed/);
  const after = apply(result, {
    type: "snapshot",
    text: target.content,
    message: target.id,
    value: { location: "Forest" },
  }).s;
  assert.equal(after.cards[0].letter, card.letter);
  assert.equal(after.cards[0].scanned, true);
});
test("analysis pauses when disabled, and a pending result cannot override a pause", async () => {
  const f = worker();
  f.response = () => {
    f.manual({ type: "auto", enabled: false });
    return JSON.stringify(outcome);
  };
  await f.run();
  assert.equal(f.s.hero.hp, 100);
  await f.run();
  assert.equal(f.count, 1);
  await assert.rejects(f.run("run"), /Enable Auto RPG/);
});
test("subscriber receives only events for enabled chats, coalesces duplicates, and ignores quiet generation", async () => {
  const handlers = {},
    sent = [],
    stored = new Map(),
    calls = [];
  let id = 0;
  const cfg = setup();
  stored.set("owner:journal-c.json", { state: cfg });
  install({
    onFrontendMessage() {},
    registerInterceptor() {},
    on: (type, f) => {
      handlers[type] = f;
      return () => delete handlers[type];
    },
    sendToFrontend: (p, u) => sent.push({ ...p, user: u }),
    userStorage: {
      exists: (f, u) => stored.has(u + ":" + f),
      getJson: (f, { userId }) => stored.get(userId + ":" + f),
      setJson: (f, v, { userId }) => stored.set(userId + ":" + f, v),
    },
    chat: { getMessages: async () => [target] },
    chats: { get: async (chat) => ({ id: chat }) },
    generate: {
      quiet: async (req) => {
        calls.push(req);
        return { content: JSON.stringify(outcome) };
      },
    },
  });
  const emit = (opts = {}, user = "owner") =>
    handlers.GENERATION_ENDED(
      {
        generationType: "normal",
        messageId: target.id,
        chatId: "c",
        generationId: String(++id),
        ...opts,
      },
      user,
    );
  emit({ generationType: "quiet" });
  emit({ error: "Failed" });
  emit({}, "other");
  await new Promise((r) => setTimeout(r, 440));
  assert.equal(calls.length, 0);
  emit();
  emit();
  handlers.MESSAGE_EDITED({ chatId: "c", message: target }, "owner");
  await new Promise((r) => setTimeout(r, 500));
  assert.equal(calls.length, 1);
  assert.equal(calls[0].userId, "owner");
  assert.equal(sent.filter((p) => p.state).length, 1);
  assert.equal(stored.get("owner:journal-c.json").state.clock.number, 1);
});
