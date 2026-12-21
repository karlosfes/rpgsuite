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
  const viewport = window.visualViewport;
  const mobile = window.matchMedia("(pointer:coarse), (max-width:600px)");
  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.title = "Open Tavern RPG Suite";
  launcher.textContent = "RPG";
  launcher.style.cssText =
    "min-height:44px;min-width:44px;touch-action:manipulation;color:inherit;background:transparent;border:1px solid currentColor;border-radius:10px;font-weight:600";
  launcher.onclick = () => tab.activate();
  function fit() {
    launcher.hidden = !mobile.matches;
    const el = frame?.element;
    if (!el || !el.isConnected) return;
    const top = el.getBoundingClientRect().top;
    const bottom = viewport
      ? viewport.offsetTop + viewport.height
      : window.innerHeight;
    const height = Math.max(168, Math.floor(bottom - Math.max(0, top) - 10));
    if (top < bottom && el.style.height !== height + "px")
      el.style.height = height + "px";
  }
  const resize = () => requestAnimationFrame(fit);
  ctx.ui.mount("chat_input_tools_left").append(launcher);
  const observer = new ResizeObserver(resize);
  observer.observe(tab.root);
  viewport?.addEventListener("resize", resize);
  viewport?.addEventListener("scroll", resize);
  window.addEventListener("resize", resize);
  mobile.addEventListener("change", resize);
  fit();
  const show = (s) => {
    status.textContent = s;
    resize();
  };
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
      initialHeight: Math.max(
        168,
        (viewport?.height || window.innerHeight) - 120,
      ),
      autoResize: false,
    });
    frame = current;
    current.onMessage((p) => {
      if (dead || current !== frame) return;
      if (p.type === "ready") {
        request = ctx.uuid.v4();
        ctx.sendToBackend({ type: "load", chatId, characterId, request });
      } else if (p.type === "draft") {
        if (ctx.composer?.getState().chatId === chatId) {
          try {
            ctx.composer.insertText(String(p.text), { at: "end" });
            current.postMessage({ type: "draftAdded", text: p.text });
          } catch (e) {
            show("Draft retained · " + e.message);
            return;
          }
          show("Added to Lumiverse draft");
        } else show("Open the chat composer first.");
      } else if (loaded && ["generate", "save"].includes(p.type)) {
        ctx.sendToBackend({ ...p, chatId, request });
      }
    });
    current.element.title = "Tavern RPG campaign";
    tab.root.append(current.element);
    resize();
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
    tab.onActivate(() => {
      schedule();
      resize();
    }),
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
    observer.disconnect();
    viewport?.removeEventListener("resize", resize);
    viewport?.removeEventListener("scroll", resize);
    window.removeEventListener("resize", resize);
    mobile.removeEventListener("change", resize);
    launcher.remove();
    clearTimeout(timer);
    for (const stop of stops) stop?.();
    frame?.destroy();
    tab.destroy();
  };
}
