import assert from "node:assert/strict";
const files = new Map(),
  replies = [];
let handle, inject;
globalThis.spindle = {
  onFrontendMessage: (f) => (handle = f),
  registerInterceptor: (f) => (inject = f),
  sendToFrontend: (p, userId) => replies.push({ ...p, userId }),
  generate: {
    quiet: async (p) => ({ content: p.messages[0].content + " " + p.userId }),
  },
  characters: { get: async (id) => ({ name: id }) },
  userStorage: {
    setJson: (path, data, { userId }) => files.set(userId + path, data),
    getJson: (path, { userId }) => files.get(userId + path),
    exists: (path, id) => files.has(id + path),
  },
};
await import("./src/backend.js");
const call = async (type, extra = {}, user = "a") => {
  await handle({ type, chatId: "campaign", ...extra }, user);
  return replies.at(-1);
};
const data = {
  prompts: { a: { text: "Quest", depth: 1, position: 1 } },
  settings: { gold: 5 },
};
await call("save", { data });
assert.deepEqual((await call("load")).data, data);
assert.deepEqual((await call("load", {}, "b")).data, {});
assert.equal(
  (await call("generate", { messages: [{ content: "hello" }] })).content,
  "hello a",
);
assert.equal((await call("load", { chatId: "../" })).type, "error");
const input = [{ content: "first" }, { content: "last" }];
assert.equal(
  (await inject(input, { chatId: "campaign", userId: "a" }))[1].content,
  "Quest",
);
for (const context of [
  { userId: "b", chatId: "campaign" },
  { userId: "a", chatId: "other" },
  { userId: "a", chatId: "campaign", generationType: "quiet" },
])
  assert.deepEqual(await inject(input, context), input);
console.log("Storage, isolation, generation and interception passed");
