import { uuidv4 } from "./stub.js";
import { createSandboxFrame } from "../../Lumiverse/frontend/src/lib/spindle/sandbox-frame.ts";
import { setup } from "../src/frontend.js";
let receive,
  active = { chatId: "abc", characterId: "Avery" },
  notify = {},
  draft = "";
const rows = [{ id: "a", content: "Hello", role: "assistant" }];
const saved = {};
window.test = { saved, rows, active, notify, draft: () => draft };
const sub = (id, f) => {
  notify[id] = f;
  return () => delete notify[id];
};
const drawer = document.createElement("section");
drawer.hidden = true;
document.body.append(drawer);
window.stopRPG = setup({
  uuid: { v4: uuidv4 },
  ui: {
    mount: (point) =>
      document.querySelector("[data-spindle-mount=" + point + "]"),
    registerDrawerTab: () => ({
      root: drawer,
      activate() {
        drawer.hidden = false;
        notify.open();
      },
      onActivate: (f) => sub("open", f),
      destroy() {},
    }),
  },
  assets: { url: () => "/dist/assets/suite.txt" },
  dom: { createSandboxFrame: (o) => createSandboxFrame("rpg", o) },
  state: { get: () => active, subscribe: sub },
  messages: { getRecent: () => rows },
  events: { on: sub },
  composer: { getState: () => active, insertText: (t) => (draft += t) },
  onBackendMessage: (f) => {
    receive = f;
    return () => {};
  },
  sendToBackend: (p) => {
    const reply = (body) =>
      receive({ ...body, request: p.request, chatId: p.chatId, id: p.id });
    if (p.type === "load")
      reply({
        type: "init",
        data: saved[p.chatId] || {},
        card: { name: p.characterId },
      });
    if (p.type === "save") {
      saved[p.chatId] = p.data;
      reply({ type: "saved" });
    }
    if (p.type === "generate")
      reply({ type: "result", content: "Model reply" });
  },
});
