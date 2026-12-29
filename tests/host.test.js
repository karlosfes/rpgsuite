import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../src/host.js";
import { fresh } from "../src/campaign.js";

function fixture(t) {
  let active = { chatId: "a" },
    notify,
    receive,
    n = 0,
    source = "Hello";
  const outbound = [],
    inserted = [],
    events = new Map();
  const ctx = {
    uuid: { v4: () => "id" + ++n },
    connections: { list: async () => [] },
    messages: {
      getRecent: () => [
        {
          id: active.chatId + "-1",
          chat_id: active.chatId,
          content: source,
          is_user: false,
        },
      ],
    },
    composer: {
      getState: () => ({ ...active, text: "" }),
      insertText: (text) => inserted.push(text),
    },
    state: {
      get: () => active,
      subscribe: (event, fn) => {
        notify = fn;
        return () => (notify = null);
      },
    },
    events: {
      on: (event, fn) => {
        events.set(event, fn);
        return () => events.delete(event);
      },
    },
    sendToBackend: (msg) => outbound.push(msg),
    onBackendMessage: (fn) => {
      receive = fn;
      return () => (receive = null);
    },
  };
  const host = connect(ctx, () => {});
  t.after(() => host.close());
  const reply = (message, extra) =>
    receive({ request: message.request, chatId: message.chatId, ...extra });
  const open = async () => {
    reply(outbound.at(-1), { state: fresh(), warning: "" });
    await new Promise((resolve) => setImmediate(resolve));
  };
  return {
    host,
    events,
    inserted,
    outbound,
    reply,
    open,
    switchChat(chatId) {
      active = { chatId };
      notify(active);
    },
    edit(content) {
      source = content;
    },
  };
}
test("switching chats discards pending requests and responses that arrive out of order", async (t) => {
  const f = fixture(t);
  await f.open();
  const a = f.host.current;
  const request = a.ai("scene");
  const sent = f.outbound.at(-1);
  f.switchChat("b");
  await f.open();
  f.reply(sent, { result: { location: "Old chat" } });
  await request;
  assert.equal(f.host.current.chat, "b");
  assert.equal(f.host.current.latest.id, "b-1");
  assert.equal(f.host.current.state.scene.location, "");
  assert.ok(!f.host.current.review);
  const save = f.host.current.commit({ type: "rest" });
  const mutation = f.outbound.at(-1);
  f.switchChat("a");
  f.reply(mutation, { state: fresh(), draft: "Wrong chat" });
  await save;
  await f.open();
  assert.deepEqual(f.inserted, []);
  assert.equal(f.host.current.error, "");
  f.host.close();
  assert.equal(f.events.size, 0);
});
test("a swipe or edit invalidates a model result, and suggestions cannot overwrite an existing quest by ID", async (t) => {
  const f = fixture(t);
  await f.open();
  const c = f.host.current;
  const task = c.ai("loot");
  f.edit("Different");
  f.reply(f.outbound.at(-1), { result: { items: [{ name: "Key" }] } });
  await task;
  assert.match(c.error, /changed/);
  assert.equal(c.review, null);
  f.edit("Hello");
  const quest = c.ai("quest");
  f.reply(f.outbound.at(-1), {
    result: { name: "Find the key", id: "1", status: "complete" },
  });
  await quest;
  assert.deepEqual(c.form.value, { name: "Find the key" });
});
test("automatic analysis doesn't replace an open edit form", async (t) => {
  const f = fixture(t);
  await f.open();
  const c = f.host.current;
  const task = c.ai("scene", c.latest, true);
  c.edit("add", { name: "Unfinished" });
  f.reply(f.outbound.at(-1), { result: { location: "Dock" } });
  await task;
  assert.equal(c.form.value.name, "Unfinished");
  assert.equal(f.outbound.length, 2);
});

test("incoming turn notifications update the open journal repeatedly without losing a draft", async (t) => {
  const f = fixture(t);
  await f.open();
  const c = f.host.current;
  assert.equal(c.notice, "");
  c.edit("note", { title: "In progress" });
  const notify = (revision, chatId = "a") =>
    f.reply(
      { chatId },
      {
        type: "turn",
        state: { ...fresh(), revision },
        log: "Saved " + revision,
        undo: true,
      },
    );
  notify(1);
  assert.equal(c.notice, "Saved 1");
  notify(2);
  notify(1);
  notify(9, "different");
  assert.equal(c.state.revision, 2);
  assert.equal(c.form.value.title, "In progress");
  assert.equal(c.notice, "Saved 2");
});
