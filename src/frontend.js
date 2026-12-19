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
  const bar = document.createElement("div");
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Tavern RPG Suite");
  bar.style.cssText =
    "display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:4px 0;color:inherit";
  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "Retry loading RPG";
  retry.hidden = true;
  tab.root.append(retry);
  let launch,
    ready = false,
    watchdog;
  function deliverLaunch() {
    if (!ready || !launch || launch.chatId !== active?.chatId) return;
    frame.postMessage({ type: "open", panel: launch.panel });
    launch = null;
  }
  for (const label of ["RPG", "Backpack", "Quests", "Settings"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.title =
      label === "RPG" ? "Open Tavern RPG Suite" : "Open RPG " + label;
    button.style.cssText =
      "cursor:pointer;font:inherit;font-size:13px;line-height:1.3;padding:6px 10px;border:1px solid currentColor;border-radius:8px;background:transparent;color:inherit";
    if (label === "RPG")
      button.style.cssText += ";font-weight:700;background:#c999481f";
    button.onclick = () => {
      const { chatId } = ctx.state.get("chat.active");
      launch = { chatId, panel: label };
      tab.activate();
      deliverLaunch();
    };
    bar.append(button);
  }
  ctx.ui.mount("chat_composer_above").append(bar);
  let frame,
    active,
    request,
    html,
    timer,
    dead = false,
    loaded = false,
    last = "";
  const show = (s) => (status.textContent = s);
  function fail(message) {
    clearTimeout(watchdog);
    show(message);
    retry.hidden = false;
  }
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
    clearTimeout(watchdog);
    ready = false;
    retry.hidden = true;
    request = null;
    frame?.destroy();
    frame = null;
    loaded = false;
    active = { ...ctx.state.get("chat.active") };
    if (launch?.chatId !== active.chatId) launch = null;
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
        ready = false;
        loaded = false;
        clearTimeout(watchdog);
        watchdog = setTimeout(
          () =>
            fail(
              "Campaign startup timed out. Check extension permissions and restart Tavern RPG Suite.",
            ),
          15000,
        );
        request = ctx.uuid.v4();
        ctx.sendToBackend({ type: "load", chatId, characterId, request });
      } else if (p.type === "started") {
        clearTimeout(watchdog);
        ready = true;
        retry.hidden = true;
        deliverLaunch();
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
      else if (p.type === "error")
        loaded
          ? show("Campaign error · " + p.error)
          : fail("Campaign error · " + p.error);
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
  async function loadSuite() {
    retry.hidden = true;
    try {
      if (!html) {
        const r = await fetch(ctx.assets.url("suite.txt"));
        if (!r.ok) throw Error("Asset unavailable " + r.status);
        html = await r.text();
      }
      mount();
    } catch (e) {
      if (!dead) fail(String(e));
    }
  }
  retry.onclick = loadSuite;
  loadSuite();
  return () => {
    dead = true;
    clearTimeout(watchdog);
    bar.remove();
    clearTimeout(timer);
    for (const stop of stops) stop?.();
    frame?.destroy();
    tab.destroy();
  };
}
