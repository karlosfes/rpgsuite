// Each campaign is private to the installing user. Serialise writes per chat.
const writes = new Map();
function pathFor(id) {
  if (typeof id !== "string" || !/^[-_a-zA-Z0-9]{1,128}$/.test(id))
    throw Error("Invalid chat");
  return "campaign-" + id + ".json";
}
async function read(id, userId) {
  const path = pathFor(id);
  await writes.get(userId + "/" + path);
  if (!(await spindle.userStorage.exists(path, userId))) return {};
  return spindle.userStorage.getJson(path, { userId });
}
spindle.onFrontendMessage(async (p, userId, frontendSessionId) => {
  const reply = (body) =>
    spindle.sendToFrontend(
      { ...body, request: p.request, id: p.id, chatId: p.chatId },
      userId,
      { frontendSessionId },
    );
  try {
    const path = pathFor(p.chatId),
      key = userId + "/" + path;
    if (p.type === "save") {
      const task = Promise.resolve(writes.get(key))
        .catch(() => {})
        .then(() => spindle.userStorage.setJson(path, p.data, { userId }));
      writes.set(key, task);
      try {
        await task;
      } finally {
        if (writes.get(key) === task) writes.delete(key);
      }
      reply({ type: "saved" });
    } else if (p.type === "load") {
      const data = await read(p.chatId, userId);
      const card = p.characterId
        ? await spindle.characters.get(p.characterId, userId)
        : null;
      reply({ type: "init", data, card: card || {} });
    } else if (p.type === "generate") {
      const { content } = await spindle.generate.quiet({
        userId,
        messages: p.messages,
        parameters: p.parameters,
      });
      reply({ type: "result", content });
    }
  } catch (e) {
    reply({
      type: p.type === "generate" ? "result" : "error",
      error: String(e.message || e),
    });
  }
});
spindle.registerInterceptor(async (messages, context) => {
  if (!context.chatId || context.generationType === "quiet") return messages;
  const { prompts = {} } = await read(context.chatId, context.userId);
  const out = messages.slice();
  for (const note of Object.values(prompts)) {
    if (!note.text) continue;
    const index =
      note.position === 1
        ? Math.max(0, out.length - (Number(note.depth) || 0))
        : 0;
    out.splice(index, 0, {
      role: ["system", "user", "assistant"][note.role] || "system",
      content: String(note.text),
    });
  }
  return out;
}, 50);
