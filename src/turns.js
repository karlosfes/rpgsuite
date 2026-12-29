import { clean } from "./campaign.js";
import { plan, turn, instructions } from "./automation.js";

const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Store only the earlier values of fields this turn actually touched. A
// separate undo buffer lets the user undo later manual actions normally.
function checkpoint(before, after, m) {
  const fields = {};
  for (const k of Object.keys(after)) {
    if (
      ["revision", "log", "next", "prefs"].includes(k) ||
      equal(before[k], after[k])
    )
      continue;
    fields[k] = before[k] ?? null;
  }
  return {
    id: m.id,
    content: m.content,
    fields,
    entry: after.log[0],
    locked: [],
  };
}
export function manualSave(record, s, undo) {
  const { state, step } = record;
  if (undo) {
    if (step?.revision === state.revision)
      return {
        state: s,
        previous: null,
        ignore: { id: step.id, content: step.content },
      };
    return {
      state: s,
      previous: null,
      step: step && { ...step, locked: step.previousLocks || [] },
      ignore: record.ignore,
    };
  }
  const locked = new Set(step?.locked);
  for (const k of Object.keys(step?.fields || {}))
    if (!equal(state[k], s[k])) locked.add(k);
  return {
    state: s,
    previous: state,
    step: step && { ...step, locked: [...locked], previousLocks: step.locked },
    ignore: record.ignore,
  };
}
function rewind({ step, state }) {
  if (step.locked.length)
    throw Error(
      "The last turn has manual changes to " +
        step.locked.join(", ") +
        ". Undo those changes first or keep this turn and continue.",
    );
  const base = { ...state, ...step.fields, log: [...state.log] };
  const i = base.log.indexOf(step.entry);
  if (i >= 0) base.log.splice(i, 1);
  return base;
}
const permissions = ["generation", "chats", "chat_mutation"];
export function missing(api) {
  return api.permissions
    ? permissions.filter((k) => !api.permissions.has(k))
    : [];
}
export function watchTurns(
  api,
  { read, path, exclusive, context, jsonAnswer },
) {
  const jobs = new Map(),
    timers = new Map(),
    subscriptions = [];
  function send(userId, chatId, data) {
    api.sendToFrontend({ type: "turn", chatId, ...data }, userId);
  }
  async function process(userId, chatId, id, event) {
    const file = path(chatId),
      key = userId + "/" + file;
    const record = await exclusive(key, () => read(api, chatId, userId));
    const { state, step } = record;
    const force = event === "run";
    if (!state.prefs.auto) {
      if (force) throw Error("Enable Auto RPG for this chat first.");
      return;
    }
    const replacing = step?.id === id;
    if (event === "MESSAGE_DELETED" && !replacing) return;
    if (!replacing && state.clock?.recent?.includes(id)) return;
    if (!replacing && event === "MESSAGE_EDITED") return;
    const denied = missing(api);
    if (denied.length)
      throw Error(
        "Grant " + denied.join(", ") + " in Extensions to run Auto RPG.",
      );
    // Limit raw history reads to the requesting user's own enabled campaign.
    const chat = await api.chats.get(chatId, userId);
    if (!chat || chat.id !== chatId) throw Error("Unable to read this chat.");
    const history = async () =>
      (
        await api.chat.getMessages(chatId, {
          tail: 100,
          light: true,
          includeExtra: false,
          ownMetadataOnly: true,
        })
      ).filter(
        (m) =>
          !m.hidden &&
          ["assistant", "user"].includes(m.role) &&
          typeof m.content === "string",
      );
    const rows = await history();
    const pos = rows.findIndex((m) => m.id === id && m.role === "assistant");
    if (event === "MESSAGE_DELETED") {
      if (pos >= 0) return;
      const base = rewind(record);
      base.revision = state.revision + 1;
      await save(
        { state: base, previous: null },
        "Last reply removed · RPG changes restored",
      );
      return;
    }
    if (pos < 0 || !rows[pos].content.trim()) {
      if (force)
        throw Error(
          "The selected reply is unavailable. Choose the latest reply.",
        );
      return;
    }
    const m = rows[pos];
    if (
      !force &&
      ((replacing && step.content === m.content) ||
        (record.ignore?.id === id && record.ignore.content === m.content))
    )
      return;
    if (!replacing && step && rows.findIndex((r) => r.id === step.id) > pos)
      return;
    if (
      !replacing &&
      event !== "GENERATION_ENDED" &&
      rows.slice(pos + 1).some((r) => r.role === "assistant")
    )
      return;
    const base = replacing ? rewind(record) : state;
    const p = plan(base);
    if (!p.r.enabled.length)
      throw Error("Choose at least one automatic feature in Settings.");
    send(userId, chatId, { running: true });
    let card = "";
    if (
      chat.character_id &&
      (!api.permissions || api.permissions.has("characters"))
    ) {
      try {
        const c = await api.characters.get(chat.character_id, userId);
        card = clean(
          [c?.name, c?.description, c?.personality].filter(Boolean).join("\n"),
          2000,
        );
      } catch {}
    }
    const input = {
      state: JSON.parse(context(base)),
      knownShops: base.prefs.hidden.includes("Market")
        ? []
        : base.vendors.slice(-12).map((v) => v.name),
      character: card,
      turns: rows
        .slice(0, pos + 1)
        .slice(-state.prefs.depth)
        .map((t) => [t.role, t.content.slice(-4000)]),
    };
    const result = await api.generate.quiet({
      userId,
      connection_id: state.prefs.profile || undefined,
      messages: [
        { role: "system", content: instructions(base, p) },
        { role: "user", content: JSON.stringify(input) },
      ],
      parameters: { max_tokens: 2600 },
    });
    const latest = await history();
    const finalPos = latest.findIndex(
      (r) => r.id === id && r.role === "assistant" && r.content === m.content,
    );
    if (finalPos < 0) return;
    const compared = (rows, pos) =>
      rows
        .slice(0, pos + 1)
        .slice(-state.prefs.depth)
        .map((t) => [t.id, t.content]);
    if (!equal(compared(rows, pos), compared(latest, finalPos)))
      throw Error(
        "A message changed during analysis. Retry to use the edited text.",
      );
    const s = turn(base, m, jsonAnswer(result.content), p);
    const next = { ...checkpoint(base, s, m), revision: s.revision };
    await save({ state: s, previous: base, step: next }, s.log[0]);
    async function save(data, log) {
      await exclusive(key, async () => {
        const now = await read(api, chatId, userId);
        if (now.state.revision !== state.revision) {
          if (!now.state.prefs.auto) return;
          throw Error(
            "Campaign changed while reading the reply. Tap Retry to analyze it again.",
          );
        }
        await api.userStorage.setJson(file, data, { userId });
        send(userId, chatId, {
          state: data.state,
          undo: !!data.previous,
          log,
          running: false,
        });
      });
    }
  }
  function enqueue(userId, chatId, id, event) {
    const key = userId + "/" + chatId;
    const job = (jobs.get(key) || Promise.resolve()).then(() =>
      process(userId, chatId, id, event),
    );
    const done = job
      .catch((e) => {
        send(userId, chatId, {
          error: String(e.message || e).slice(0, 300),
          id,
          running: false,
        });
      })
      .finally(() => {
        if (jobs.get(key) === done) {
          jobs.delete(key);
          send(userId, chatId, { running: false });
        }
      });
    jobs.set(key, done);
    return job;
  }
  function schedule(event, p, userId) {
    const chatId = p?.chatId,
      id = p?.messageId || p?.message?.id;
    if (
      !userId ||
      !chatId ||
      !id ||
      p.error ||
      p.inserted ||
      p.impersonateDraft ||
      ["quiet", "impersonate"].includes(p.generationType) ||
      p.message?.is_user ||
      p.message?.extra?.is_system
    )
      return;
    if (event === "MESSAGE_SENT" && !p.authored) return;
    if (
      event === "MESSAGE_SWIPED" &&
      p.action === "updated" &&
      p.swipeId !== p.message?.swipe_id
    )
      return;
    const key = userId + "/" + chatId + "/" + id;
    const pending = timers.get(key);
    clearTimeout(pending?.timer);
    if (pending?.event === "GENERATION_ENDED" && event !== "MESSAGE_DELETED")
      event = pending.event;
    const timer = setTimeout(() => {
      timers.delete(key);
      enqueue(userId, chatId, id, event).catch(() => {});
    }, 350);
    timers.set(key, { timer, event });
  }
  function subscribe() {
    if (!api.on || subscriptions.length || missing(api).length) return;
    for (const e of [
      "GENERATION_ENDED",
      "MESSAGE_EDITED",
      "MESSAGE_SENT",
      "MESSAGE_SWIPED",
      "SWIPE_EDITED",
      "MESSAGE_DELETED",
    ])
      subscriptions.push(api.on(e, (p, u) => schedule(e, p, u)));
  }
  subscribe();
  api.permissions?.onChanged(({ permission, granted }) => {
    if (!permissions.includes(permission)) return;
    if (granted) subscribe();
    else for (const fn of subscriptions.splice(0)) fn?.();
  });
  return { enqueue };
}
