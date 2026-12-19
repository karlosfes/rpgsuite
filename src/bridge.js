export const characters = [],
  extension_settings = {},
  groups = [],
  selected_group = null,
  selected_world_info = [],
  world_names = [],
  power_user = {},
  tags = [],
  tag_map = {},
  user_avatar = "player",
  name1 = "You",
  extension_prompt_types = { IN_PROMPT: 0, IN_CHAT: 1, BEFORE_PROMPT: 2 },
  extension_prompt_roles = { SYSTEM: 0, USER: 1, ASSISTANT: 2 },
  DEFAULT_FILTER_STATE = {};
const unsupported = () => {
  throw Error("This SillyTavern host operation is unavailable in Lumiverse");
};
export {
  unsupported as setUserAvatar,
  unsupported as initPersona,
  unsupported as addTagsToEntity,
  unsupported as removeTagFromEntity,
  unsupported as openGroupById,
  unsupported as editGroup,
  unsupported as deleteCharacter,
  unsupported as setUserName,
};
export const getUserAvatars = () => [],
  getRequestHeaders = () => ({}),
  MacrosParser = { registerMacro() {} },
  SlashCommand = { fromProps: (x) => x },
  SlashCommandParser = { addCommandObject() {} };
const bus = new Map();
export const event_types = new Proxy({}, { get: (_, k) => k }),
  eventSource = {
    on(k, f) {
      if (!bus.has(k)) bus.set(k, new Set());
      bus.get(k).add(f);
    },
    off(k, f) {
      bus.get(k)?.delete(f);
    },
    once(k, f) {
      const g = (...a) => {
        this.off(k, g);
        return f(...a);
      };
      this.on(k, g);
    },
    async emit(k, ...args) {
      for (const f of [...(bus.get(k) || [])])
        try {
          await f(...args);
        } catch (e) {
          console.error(k, e);
        }
    },
  };
const post = (p) => window.spindleSandbox.postMessage(p),
  pending = new Map(),
  chat = [],
  prompts = {},
  memory = {},
  metadata = {};
let ctx,
  timer,
  seq = 0;
export const getContext = () => ctx,
  substituteParams = (s) =>
    String(s)
      .replace(/{{user}}/gi, name1)
      .replace(/{{char}}/gi, () => ctx.name2),
  messageFormatting = (s) => $("<div>").text(s).html();
export function saveChatDebounced() {
  clearTimeout(timer);
  timer = setTimeout(save, 30);
}
export { saveChatDebounced as saveSettingsDebounced, save as saveSettings };
function save() {
  if (!ctx) return;
  for (const m of chat) if (m.id) memory[m.id] = m.extra;
  post({
    type: "save",
    data: JSON.parse(
      JSON.stringify({
        settings: extension_settings,
        memory,
        metadata,
        prompts,
        local,
      }),
    ),
  });
}
export function setExtensionPrompt(key, text, position, depth, scan, role) {
  if (text) prompts[key] = { text, position, depth, role };
  else delete prompts[key];
  saveChatDebounced();
}
const local = Object.create(null);
function generate(messages, parameters = {}) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => {
      pending.delete(id);
      reject(Error("Model timeout"));
    }, 120000);
    pending.set(id, (r) => {
      clearTimeout(t);
      pending.delete(id);
      r.error ? reject(Error(r.error)) : resolve(r.content);
    });
    post({ type: "generate", messages, parameters, id });
  });
}
export function updateMessageBlock(i) {
  const m = chat[i];
  if (!m) return;
  let row = $('#chat .mes[mesid="' + i + '"]');
  if (!row.length)
    row = $(
      '<article class="mes"><b class="ch_name"></b><div class="mes_block"><div class="mes_text"></div><div class="mes_buttons"></div></div></article>',
    )
      .attr("mesid", i)
      .appendTo("#chat");
  row.attr("is_user", String(m.is_user));
  row.find(".ch_name").text(m.name);
  row.find(".mes_text").text(m.mes);
}
async function sync(rows, first = false) {
  const old = chat.slice(),
    byId = new Map(old.map((m) => [m.id, m]));
  chat.splice(
    0,
    chat.length,
    ...rows.map((r) => ({
      id: r.id,
      mes: r.content,
      is_user: r.role === "user",
      is_system: r.role === "system",
      name: r.role === "user" ? name1 : ctx.name2,
      send_date: r.created_at,
      swipe_id: r.swipe_id || 0,
      extra: byId.get(r.id)?.extra || memory[r.id] || {},
    })),
  );
  if (first || chat.length < old.length) {
    $("#chat").empty();
    chat.forEach((_, i) => updateMessageBlock(i));
    if (!first) await eventSource.emit("MESSAGE_DELETED", chat.length);
    return;
  }
  for (const [i, m] of chat.entries()) {
    const before = old[i];
    if (
      before?.id === m.id &&
      before.mes === m.mes &&
      before.swipe_id === m.swipe_id
    )
      continue;
    updateMessageBlock(i);
    if (m.is_system) continue;
    if (!byId.has(m.id))
      await eventSource.emit(
        m.is_user ? "MESSAGE_SENT" : "MESSAGE_RECEIVED",
        i,
      );
    else if (byId.get(m.id).mes !== m.mes)
      await eventSource.emit(
        byId.get(m.id).swipe_id !== m.swipe_id
          ? "MESSAGE_SWIPED"
          : "MESSAGE_EDITED",
        i,
      );
    await eventSource.emit(
      m.is_user ? "USER_MESSAGE_RENDERED" : "CHARACTER_MESSAGE_RENDERED",
      i,
    );
  }
  await eventSource.emit("GENERATION_ENDED", chat.length - 1);
  saveChatDebounced();
}
export function boot(load) {
  for (const k of ["localStorage", "sessionStorage"])
    Object.defineProperty(window, k, {
      value: {
        getItem: (key) => local[key] ?? null,
        setItem(key, v) {
          local[key] = String(v);
          saveChatDebounced();
        },
        removeItem(key) {
          delete local[key];
          saveChatDebounced();
        },
      },
    });
  const toast = (msg) => {
    $("#notice").text(String(msg)).show().delay(3600).fadeOut();
  };
  window.toastr = {
    info: toast,
    error: toast,
    warning: toast,
    success: toast,
    clear() {},
  };
  window.fetch = async (url, opts = {}) => {
    if (String(url).includes("/chat/completions")) {
      const { messages, temperature, max_tokens } = JSON.parse(opts.body);
      const content = await generate(messages, { temperature, max_tokens });
      return Response.json({
        choices: [
          { message: { role: "assistant", content }, finish_reason: "stop" },
        ],
        usage: {},
      });
    }
    if (String(url).endsWith("/models"))
      return Response.json({ data: [{ id: "Lumiverse" }] });
    if (String(url).includes("suite.json"))
      return Response.json(window.catalog);
    return new Response("Unavailable in Lumiverse", { status: 404 });
  };
  let chain = Promise.resolve();
  window.spindleSandbox.onMessage(async (p) => {
    if (p.type === "result") return pending.get(p.id)?.(p);
    if (p.type === "rows") {
      chain = chain.then(() => sync(p.rows)).catch(console.error);
      return;
    }
    if (p.type === "open" && ctx) {
      const settings = p.panel === "Settings";
      $("#settings").toggle(settings);
      $("#chat").toggle(!settings);
      $("#rpg-inventory-modal,#rpg-quest-modal").removeClass("visible");
      if (p.panel === "Backpack" || p.panel === "Quests") {
        if (!extension_settings.tavern_rpg_engine.enabled) {
          toast("Enable RPG Engine in Settings first.");
          return;
        }
        $(
          p.panel === "Backpack"
            ? "#rpg-inventory-btn"
            : "#rpg-quest-toggle-btn",
        ).trigger("click");
      }
      return;
    }
    if (p.type === "flush") return save();
    if (p.type !== "init" || ctx) return;
    const { chatId, card = {}, data = {}, rows } = p;
    Object.assign(
      extension_settings,
      {
        rpg_phone: { language: "en" },
        tavern_doors: { language: "en" },
        rpg_hub: { onStartup: false },
        tavern_rpg_engine: {
          enabled: true,
          apiKey: "Lumiverse",
          model: "Lumiverse",
          baseUrl: "https://lumiverse.invalid/v1",
        },
        rpg_suite_hub: { greeted: true, dismissed: true },
      },
      data.settings,
    );
    Object.assign(memory, data.memory);
    Object.assign(metadata, data.metadata);
    Object.assign(local, data.local);
    characters.push({
      ...card,
      avatar: card.id || chatId,
      name: card.name || "Character",
      data: { ...card, ...card.data },
    });
    ctx = {
      chat,
      chatId,
      chatMetadata: metadata,
      characterId: 0,
      characters,
      name1,
      name2: characters[0].name,
      groups,
      groupId: null,
      eventSource,
      event_types,
      extensionSettings: extension_settings,
      saveChat: save,
      saveMetadata: save,
      saveSettingsDebounced: saveChatDebounced,
      setExtensionPrompt,
      getCurrentChatId: () => chatId,
      getCurrentLocale: () => "en",
      getMessageTimeStamp: () => new Date().toISOString(),
      substituteParams,
      mainApi: "openai",
      getChatCompletionModel: () => "Lumiverse",
      generateQuietPrompt: (s) =>
        generate([{ role: "user", content: s.quietPrompt || s }]),
      addOneMessage: () => toast("Use the draft button to write to Lumiverse"),
    };
    window.SillyTavern = { getContext };
    await sync(rows, true);
    $("#label").text(ctx.name2);
    $("#switch").on("click", () => {
      $("#settings,#chat").toggle();
    });
    $(document).on("click", ".inline-drawer-toggle", function () {
      $(this)
        .closest(".inline-drawer")
        .children(".inline-drawer-content")
        .toggle();
    });
    $("#send_but").on("click", () => {
      const text = $("#send_textarea").val();
      if (text) {
        post({ type: "draft", text });
        $("#send_textarea").val("");
      }
    });
    await load();
    $(async () => {
      await eventSource.emit("APP_READY");
      await eventSource.emit("CHAT_CHANGED", chatId);
      $("#chat").scrollTop(1e7);
      post({ type: "started" });
      saveChatDebounced();
    });
  });
  post({ type: "ready" });
}
