export function setup(ctx) {
  const tab = ctx.ui.registerDrawerTab({
    id: "tavern_rpg",
    title: "Tavern RPG Suite",
    shortName: "RPG",
    keywords: ["inventory", "quests", "diary"],
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2 22 8v9l-10 5-10-5V8zM2 8l10 5 10-5M12 13v9M12 2v5"/></svg>',
  });
  const status = document.createElement("div");
  status.style.cssText = "padding:5px;font-size:12px";
  tab.root.append(status);
  let frame,
    active,
    request,
    html,
    timer,
    dead = false,
    loaded = false,
    last = "";
  const show = (s) => (status.textContent = s);
  const rows = () =>
    ctx.messages
      .getRecent(200)
      .map(({ id, content, role, swipe_id, created_at }) => ({
        id,
        content,
        role,
        swipe_id,
        created_at,
      }));
  function refresh() {
    if (
      !loaded ||
      !frame ||
      active.chatId !== ctx.state.get("chat.active").chatId
    )
      return;
    const list = rows(),
      key = JSON.stringify(list);
    if (key === last) return;
    last = key;
    frame.postMessage({ type: "rows", rows: list });
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(refresh, 350);
  }
  function mount() {
    if (dead || !html) return;
    frame?.destroy();
    frame = null;
    loaded = false;
    active = { ...ctx.state.get("chat.active") };
    if (!active.chatId) {
      show("Open a chat to start a campaign.");
      return;
    }
    show("Opening campaign…");
    const { chatId, characterId } = active;
    const current = ctx.dom.createSandboxFrame({
      html,
      initialHeight: Math.max(460, window.innerHeight - 155),
      autoResize: false,
    });
    frame = current;
    current.onMessage((p) => {
      if (dead || current !== frame) return;
      if (p.type === "ready") {
        request = globalThis.crypto.randomUUID?.() ?? String(Date.now());
        ctx.sendToBackend({ type: "load", chatId, characterId, request });
      } else if (p.type === "draft") {
        if (ctx.composer?.getState().chatId === chatId) {
          ctx.composer.insertText(String(p.text), { at: "end" });
          show("Added to Lumiverse draft");
        } else show("Open the chat composer first.");
      } else if (loaded && ["generate", "save"].includes(p.type)) {
        ctx.sendToBackend({ ...p, chatId, request });
      }
    });
    tab.root.append(current.element);
  }
  const stops = [
    ctx.onBackendMessage((p) => {
      if (!frame || p.request !== request || p.chatId !== active.chatId) return;
      if (p.type === "init") {
        const list = rows();
        last = JSON.stringify(list);
        loaded = true;
        frame.postMessage({ ...p, rows: list });
        show("Campaign open · Lumiverse connection");
      } else if (p.type === "result") frame.postMessage(p);
      else if (p.type === "error") show("Campaign error · " + p.error);
      else if (p.type === "saved") show("Saved · Lumiverse connection");
    }),
    ctx.state.subscribe("chat.active", (a) => {
      if (a.chatId !== active?.chatId || a.characterId !== active?.characterId)
        mount();
    }),
    ctx.state.subscribe("chat.messageCount", schedule),
    tab.onActivate(schedule),
    ...[
      "MESSAGE_SENT",
      "MESSAGE_EDITED",
      "MESSAGE_DELETED",
      "MESSAGE_SWIPED",
      "GENERATION_ENDED",
      "CHARACTER_MESSAGE_RENDERED",
    ].map((k) => ctx.events.on(k, schedule)),
  ];
  show("Loading Tavern RPG…");
  fetch(ctx.assets.url("suite.txt"))
    .then((r) => {
      if (!r.ok) throw Error("Asset unavailable " + r.status);
      return r.text();
    })
    .then((s) => {
      html = s;
      mount();
    })
    .catch((e) => show(String(e)));
  return () => {
    dead = true;
    clearTimeout(timer);
    for (const stop of stops) stop?.();
    frame?.destroy();
    tab.destroy();
  };
}
