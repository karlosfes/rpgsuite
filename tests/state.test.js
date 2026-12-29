import test from "node:test";
import assert from "node:assert/strict";
import { fresh, apply, migrate, weight } from "../src/campaign.js";
import { install, context } from "../src/backend.js";
import { messages } from "../src/host.js";
function game() {
  let s = fresh();
  return {
    get state() {
      return s;
    },
    do(type, p = {}) {
      const r = apply(s, { type, ...p }, () => 0.3);
      s = r.s;
      return r;
    },
  };
}
test("buy, equip, repair, sell and craft are atomic", () => {
  const g = game();
  g.do("buy", { id: "1", other: "5" });
  const id = g.state.bag[0].id;
  assert.equal(g.state.coins, 7);
  assert.throws(() => g.do("buy", { id: "1", other: "5" }), /coins/);
  g.do("gear", { action: "equip", id });
  g.do("gear", { action: "use", id });
  assert.equal(g.state.bag[0].condition, 95);
  g.do("gear", { action: "repair", id });
  assert.equal(g.state.coins, 6);
  g.do("buy", { id: "1", other: "4" });
  g.do("craft", { id, other: g.state.bag[1].id, name: "Saber" });
  assert.equal(g.state.bag[0].power, 12);
  assert.equal(weight(g.state), 2);
  assert.equal(g.state.bag[0].equipped, true);
  g.do("gear", { action: "sell", id });
  assert.equal(g.state.bag.length, 0);
  assert.throws(
    () =>
      g.do("add", { items: [{ name: "Key" }, { name: "Anvil", weight: 80 }] }),
    /full/,
  );
  assert.equal(g.state.bag.length, 0);
});
test("a quest pays once, locked rooms and turn counters work", () => {
  const g = game();
  g.do("quest", { name: "Cross", reward: 12 });
  const q = { id: g.state.quests[0].id };
  g.do("advance", q);
  assert.match(context(g.state), /Cross/);
  g.do("advance", q);
  assert.throws(() => g.do("advance", q));
  assert.equal(g.state.coins, 37);
  g.do("effect", { name: "Blessed", turns: 1 });
  g.do("place", { name: "Gate", key: "Key" });
  const p = { id: g.state.places[0].id };
  assert.throws(() => g.do("travel", p), /Requires/);
  g.do("add", { items: [{ name: "Key" }] });
  assert.match(g.do("travel", p).draft, /Gate/);
  assert.equal(g.state.hero.effects.length, 0);
});
test("dream rewards, skills and costs", () => {
  const g = game();
  g.do("skill", { name: "Stealth", cost: 5, bonus: 3 });
  g.do("roll", { id: g.state.hero.skills[0].id });
  assert.equal(g.state.roll.total, 10);
  g.do("dungeon", { move: "enter" });
  g.do("dungeon", { move: "spell" });
  assert.equal(g.state.hero.mana, 83);
  assert.equal(g.state.run.floor, 2);
  g.do("dungeon", { move: "leave" });
  assert.equal(g.state.coins, 35);
});
test("0.1 save upgrade reads the requested campaign only", () => {
  const old = {
    settings: {
      tavern_rpg_engine: {
        chatStates: {
          a: {
            inventory: [{ name: "Bread", type: "food", food: 9 }],
            coins: 2,
          },
          b: { coins: 50 },
        },
      },
      rpg_vitals: { chatStates: { a: { hp: 90, maxHp: 180 } } },
    },
  };
  const s = migrate(old, "a");
  assert.equal(s.coins, 2);
  assert.equal(s.bag[0].kind, "Food");
  assert.equal(s.hero.hp, 50);
  assert.equal(old.settings.tavern_rpg_engine.chatStates.a.inventory.length, 1);
});
test("message roles use Lumiverse's is_user field", () => {
  const rows = messages({
    messages: {
      getRecent: () => [
        { chat_id: "x", is_user: true },
        { chat_id: "y", is_user: false },
        { chat_id: "x", is_user: false },
      ],
    },
    state: { get: () => ({ chatId: "x" }) },
  });
  assert.deepEqual(
    rows.map((r) => r.role),
    ["user", "assistant"],
  );
});
function fixture() {
  const files = new Map(),
    responses = {},
    calls = [];
  let listener,
    interceptor,
    req = 0;
  install({
    userStorage: {
      exists: (f, u) => files.has(u + f),
      setJson: (f, v, { userId }) => files.set(userId + f, structuredClone(v)),
      getJson: (f, { userId }) => structuredClone(files.get(userId + f)),
    },
    onFrontendMessage: (f) => (listener = f),
    sendToFrontend: (r, user, { frontendSessionId }) => {
      assert.equal(frontendSessionId, user + "session");
      responses[r.request] = r;
    },
    registerInterceptor: (f) => (interceptor = f),
    generate: {
      quiet: (opts) => {
        calls.push(opts);
        return { content: '{"body":"Hi","from":"Sky"}' };
      },
    },
  });
  return {
    calls,
    interceptor,
    async rpc(p, user = "A") {
      const request = "req" + ++req;
      await listener({ request, chatId: "abc", ...p }, user, user + "session");
      return responses[request];
    },
  };
}
test("isolation, racing updates, undo and privacy", async () => {
  const { rpc, interceptor, calls } = fixture();
  const a = {
    type: "mutate",
    revision: 0,
    action: { type: "thread", name: "Sky" },
  };
  const results = await Promise.all([rpc(a), rpc(a)]);
  assert.equal(results.filter((r) => r.conflict).length, 1);
  const r = await rpc({
    type: "mutate",
    revision: 1,
    action: { type: "text", id: "10", from: "You", body: "Private" },
  });
  assert.equal(r.state.threads[0].messages.length, 1);
  assert.equal((await rpc({ type: "open" }, "B")).state.threads.length, 0);
  assert.equal(
    (await rpc({ type: "open", chatId: "xyz" })).state.threads.length,
    0,
  );
  assert.match((await rpc({ type: "open", chatId: "../" })).error, /Invalid/);
  await rpc({
    type: "generate",
    task: "phone",
    thread: "10",
    turns: [{ content: "Excluded" }],
  });
  assert.match(JSON.stringify(calls), /Private/);
  assert.doesNotMatch(JSON.stringify(calls), /Excluded/);
  const normal = await interceptor([], { chatId: "abc", userId: "A" });
  assert.equal(normal.length, 1);
  assert.doesNotMatch(normal[0].content, /Private/);
  assert.deepEqual(await interceptor([], { chatId: "abc", userId: "B" }), []);
  const undo = await rpc({
    type: "mutate",
    revision: 2,
    action: { type: "undo" },
  });
  assert.equal(undo.state.revision, 3);
  assert.equal(undo.state.threads[0].messages.length, 0);
});

test("a scene snapshot stores only scene fields and keeps private phone data out of context", () => {
  const g = game();
  g.do("thread", { name: "Hidden" });
  g.do("text", { id: "10", from: "You", body: "private 123" });
  g.do("snapshot", {
    message: "a",
    text: "A tower",
    value: { location: "Tower", weather: "Fog", threads: g.state.threads },
    people: [{ name: "Scout", stats: [null, { name: "Trust", value: 75 }] }],
  });
  assert.equal(g.state.scene.location, "Tower");
  assert.equal(g.state.cards[0].scene.weather, "Fog");
  assert.equal(g.state.cast[0].stats[0].value, 75);
  assert.equal(g.state.scene.threads, undefined);
  assert.doesNotMatch(context(g.state), /private 123/);
  for (let i = 0; i < 60; i++)
    g.do("snapshot", {
      message: String(i),
      text: "Again",
      value: { location: "Tower" },
    });
  assert.equal(g.state.cards.length, 50);
  assert.ok(JSON.stringify(g.state).length < 30000);
});
test("0.1 equipment, diary, atlas and phone upgrade without pinning private text", () => {
  const old = {
    settings: {
      rpg_equipment: {
        chatStates: {
          a: { slots: { weapon: { name: "Bow", dur: 25, max: 50 } } },
        },
      },
      rpg_diary: {
        chatStates: {
          a: { entries: [{ text: "Private diary", loc: "Inn" }] },
          b: { entries: [{ text: "Wrong diary" }] },
        },
      },
      rpg_phone: {
        threads: {
          Milo: [
            { who: "user", text: "Ring" },
            { name: "Milo", text: "Private line" },
          ],
        },
      },
      rpg_map_engine: {
        mapStates: {
          a: {
            maps: [
              {
                name: "Island",
                blocks: [
                  {
                    name: "Pier",
                    locations: [
                      { name: "Tower", sublocs: [{ name: "Attic" }] },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    },
  };
  const s = migrate(old, "a");
  assert.equal(s.places[0].area, "Pier / Tower");
  assert.equal(s.places[0].name, "Attic");
  assert.equal(s.bag[0].condition, 50);
  assert.equal(s.bag[0].equipped, true);
  assert.equal(s.notes.length, 1);
  assert.equal(s.threads[0].messages[0].from, "You");
  assert.doesNotMatch(context(s), /Private/);
});
test("phone edits, reactions and contact changes preserve the rest of a conversation", () => {
  const g = game();
  g.do("thread", { name: "Luna" });
  g.do("text", { id: "10", body: "Come", from: "You" });
  g.do("thread", { id: "10", name: "Friends", members: "Luna, Pat" });
  g.do("editText", { id: "10", other: "11", body: "Hello" });
  g.do("react", { id: "10", other: "11" });
  assert.equal(g.state.threads[0].messages[0].text, "Hello");
  assert.equal(g.state.threads[0].messages[0].liked, true);
  g.do("editText", { id: "10", other: "11", remove: true });
  assert.equal(g.state.threads[0].messages.length, 0);
});
test("fold and unfold only a complete history range, leaving saved messages and tools alone", async () => {
  const { rpc, interceptor } = fixture();
  const action = {
    type: "note",
    title: "Old days",
    kind: "Arc",
    body: "A short memory",
    folded: true,
    range: ["a", "b"],
  };
  const ctx = { chatId: "abc", userId: "A" };
  const turns = ["a", "b", "c"].map((id, i) => ({
    role: i % 2 ? "assistant" : "user",
    content: "Line " + i,
    sourceMessageId: id,
    __isChatHistory: true,
  }));
  await rpc({ type: "mutate", action, revision: 0 });
  const r = await interceptor(turns, ctx);
  assert.equal(r.length, 3);
  assert.match(r[1].content, /short memory/);
  assert.equal(r[2], turns[2]);
  assert.equal(turns[0].content, "Line 0");
  assert.deepEqual(
    (await interceptor(turns.slice(1), ctx)).slice(1),
    turns.slice(1),
  );
  const tool = [turns[0], { ...turns[1], content: [{ type: "tool_use" }] }];
  assert.deepEqual((await interceptor(tool, ctx)).slice(1), tool);
  assert.deepEqual(
    await interceptor(turns, { ...ctx, generationType: "quiet" }),
    turns,
  );
  const overlap = await rpc({ type: "mutate", action, revision: 1 });
  assert.match(overlap.error, /Unfold/);
  await rpc({
    type: "mutate",
    action: { ...action, id: "10", folded: false },
    revision: 1,
  });
  assert.deepEqual((await interceptor(turns, ctx)).slice(1), turns);
});

test("a thought added to an earlier scene keeps its original place and cast", () => {
  const g = game();
  g.do("snapshot", {
    message: "old",
    text: "Hi",
    value: { location: "Inn" },
    people: [{ name: "Innkeeper", bond: 60 }],
  });
  g.do("scene", { value: { location: "Beach" } });
  g.do("snapshot", { message: "old", text: "Hi", thought: "A stranger!" });
  assert.equal(g.state.cards[0].scene.location, "Inn");
  assert.equal(g.state.cards[0].people[0].name, "Innkeeper");
  assert.equal(g.state.scene.location, "Beach");
});
test("a late interceptor grant activates continuity without re-enabling the extension", () => {
  let changed,
    registrations = 0;
  install({
    onFrontendMessage() {},
    registerInterceptor() {
      registrations++;
    },
    permissions: { has: () => false, onChanged: (f) => (changed = f) },
  });
  assert.equal(registrations, 0);
  changed({ permission: "characters", granted: true });
  changed({ permission: "interceptor", granted: true });
  assert.equal(registrations, 1);
});
