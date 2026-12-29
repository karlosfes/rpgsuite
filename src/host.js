import { clean, person, fresh } from "./campaign.js";

export function messages(ctx) {
  const id = ctx.state.get("chat.active")?.chatId;
  return ctx.messages
    .getRecent(100)
    .filter(
      (m) =>
        (!m.chat_id || m.chat_id === id) &&
        !m.hidden &&
        !m.extra?.hidden &&
        !m.extra?.is_system &&
        m.role !== "system",
    )
    .map((m) => ({
      id: m.id,
      role: m.is_user || m.role === "user" ? "user" : "assistant",
      name: m.name,
      content: m.content || "",
      swipe: m.swipe_id || 0,
    }));
}
export const stamp = (m) => (m ? [m.id, m.swipe, m.content].join("|") : "");
export function connect(ctx, render) {
  const pending = new Map(),
    sinks = new Set(),
    cleanups = [];
  let session,
    dead = false,
    timer,
    toast,
    recording;
  const changed = () => {
    if (!dead) {
      render(session);
      for (const sink of sinks) sink();
    }
  };
  const mounted = (c) => !dead && c === session;
  const rpc = (c, type, payload = {}) =>
    new Promise((resolve, reject) => {
      const request = ctx.uuid.v4();
      const timeout = setTimeout(
        () => {
          pending.delete(request);
          reject(
            Error(
              type === "open"
                ? "Worker unavailable. Check extension status and retry."
                : "Request timed out. Reload to check saved changes.",
            ),
          );
        },
        type === "open" ? 14000 : 125000,
      );
      pending.set(request, {
        chat: c.chat,
        finish: (r) => {
          clearTimeout(timeout);
          pending.delete(request);
          if (r.error) reject(Error(r.error));
          else resolve(r);
        },
      });
      try {
        ctx.sendToBackend({ ...payload, type, chatId: c.chat, request });
      } catch (e) {
        pending.get(request).finish({ error: e.message });
      }
    });
  cleanups.push(
    ctx.onBackendMessage((p) => {
      if (p?.type === "turn") {
        const c = session;
        if (!c || c.chat !== p.chatId || !c.state) return;
        c.reading = !!p.running;
        if (p.running) {
          c.retry = null;
          c.error = "";
        }
        if (p.error) {
          c.error = p.error;
          c.retry = p.id;
        }
        if (p.state && p.state.revision > c.state.revision) {
          c.state = p.state;
          c.undo = p.undo;
          c.retry = null;
          readTurns(c);
          if (p.log) c.notify(p.log);
        }
        changed();
        return;
      }
      const job = pending.get(p?.request);
      if (job && job.chat === p.chatId) job.finish(p);
    }),
  );
  function create(active) {
    const c = {
      chat: active.chatId,
      character: active.characterId,
      route: "Home",
      turns: [],
      form: null,
      prefs: [],
      busy: "",
      error: "",
      notice: "",
      card: {},
      reply: null,
      game: null,
    };
    function showError(e) {
      if (!mounted(c)) return;
      c.error = e.message || String(e);
      changed();
    }
    function notice(msg) {
      clearTimeout(toast);
      c.notice = msg;
      changed();
      toast = setTimeout(() => {
        if (mounted(c)) {
          c.notice = "";
          changed();
        }
      }, 3200);
    }
    async function run(label, fn) {
      if (!mounted(c) || c.busy) return;
      c.busy = label;
      c.error = "";
      c.retry = null;
      changed();
      try {
        await fn();
      } catch (e) {
        showError(e);
      } finally {
        if (mounted(c)) {
          c.busy = "";
          changed();
        }
      }
    }
    function go(route) {
      if (recording && route !== "Phone") recording.cancel();
      c.form = null;
      c.route = route;
      if (!c.retry) c.error = "";
      c.review = null;
      c.notice = "";
      changed();
    }
    function stage(text) {
      const composer = ctx.composer;
      if (!composer || composer.getState().chatId !== c.chat) {
        c.buffer = text;
        throw Error("Open the matching composer and retry the draft.");
      }
      try {
        composer.insertText((composer.getState().text ? "\n" : "") + text, {
          at: "end",
        });
        c.buffer = "";
        c.error = "";
        notice("Added to your draft");
      } catch (e) {
        c.buffer = text;
        throw e;
      }
    }
    async function write(action, after) {
      const { form, review } = c;
      const result = await rpc(c, "mutate", {
        revision: c.state.revision,
        action,
      });
      if (!mounted(c)) return;
      if (result.state.revision < c.state.revision) return;
      c.state = result.state;
      c.undo = result.undo;
      if (result.conflict)
        throw Error(
          "This campaign changed elsewhere. Refreshed your copy. Review and try again.",
        );
      if (c.form === form) c.form = null;
      if (c.review === review) c.review = null;
      if (after) after();
      if (result.draft) stage(result.draft);
      else if (result.log) notice(result.log);
    }
    function suggest(task, m, thread, range) {
      const i = m ? c.turns.findIndex((r) => r.id === m.id) : -1;
      const turns = i < 0 ? c.turns : c.turns.slice(0, i + 1);
      const subject =
        task === "banter"
          ? [c.card.name, c.game?.name, c.game?.msg, c.game?.done]
              .filter(Boolean)
              .join(" · ")
          : m?.name || c.card.name;
      return rpc(c, "generate", {
        task,
        turns:
          task === "phone" ? [] : range || turns.slice(-c.state.prefs.depth),
        thread,
        subject,
        card: [c.card.name, c.card.description, c.card.personality]
          .filter(Boolean)
          .join("\n"),
      }).then((r) => r.result);
    }
    function sceneAction(m, data) {
      if (
        !data ||
        !["location", "time", "present", "weather", "date", "mood"].some((k) =>
          clean(data[k]),
        )
      )
        throw Error("No scene details returned. Try another reply.");
      const people = Array.isArray(data.people)
        ? data.people
            .filter((a) => clean(a?.name))
            .slice(0, 10)
            .map((a) => {
              const old = c.state.cast.find(
                (p) => p.name.toLowerCase() === clean(a.name).toLowerCase(),
              );
              return person({
                ...old,
                ...a,
                place: clean(a.place) || old?.place,
                role: clean(a.role) || old?.role,
                stats:
                  Array.isArray(a.stats) && a.stats.length
                    ? a.stats
                    : old?.stats,
              });
            })
        : [];
      const old = c.state.cards.find(
        (x) => x.message === m.id && x.text === m.content.slice(-700).trim(),
      );
      const value = { ...c.state.scene };
      for (const key of Object.keys(fresh().scene))
        if (clean(data[key])) value[key] = clean(data[key], 220);
      if (Array.isArray(data.fields))
        value.fields = c.state.prefs.trackers.map((n, i) => ({
          name: n,
          value:
            clean(data.fields.find((f) => f?.name === n)?.value, 140) ||
            clean(data.fields[i]?.value, 140) ||
            value.fields?.[i]?.value ||
            "",
        }));
      return {
        type: "snapshot",
        message: m.id,
        text: m.content.slice(-700),
        value,
        people,
        thought: data.thought || old?.thought,
        ambient: data.ambient || old?.ambient,
      };
    }
    function ai(task, m = c.latest, automatic = false, range) {
      if (c.busy) return;
      if (!automatic) {
        c.review = null;
        c.notice = "";
      }
      const thread = c.thread,
        form = c.form,
        route = c.route,
        game = c.game,
        position = game?.msg;
      if (task === "loot" && m) {
        const card = c.state.cards.find(
          (a) => a.message === m.id && a.text === m.content.slice(-700).trim(),
        );
        if (card?.scanned) {
          if (card.loot?.length)
            c.review = { task, items: card.loot, source: m.id };
          else return notice("Already searched · nothing left");
          changed();
          return;
        }
      }
      const original = stamp(m);
      return run("Reading " + task + "…", async () => {
        const result = await suggest(task, m, thread, range);
        if (!mounted(c)) return;
        if (c.form !== form || c.route !== route || c.thread !== thread) return;
        if (range) {
          const now = messages(ctx);
          const start = now.findIndex((t) => t.id === range[0].id);
          if (
            start < 0 ||
            !range.every((t, i) => stamp(t) === stamp(now[start + i]))
          )
            throw Error("These messages changed. Choose the range again.");
        }
        if (
          m &&
          task !== "phone" &&
          original !== stamp(messages(ctx).find((t) => t.id === m.id))
        )
          throw Error("The selected message changed. Try again.");
        if (task === "banter") {
          if (c.game === game && c.game?.msg === position)
            c.game.reaction = clean(result.body, 600);
          return;
        }
        if (task === "scene") {
          const action = sceneAction(m, result);
          if (automatic) return write(action);
          c.review = { task, action };
        } else if (task === "loot" || task === "starter") {
          const items = (Array.isArray(result.items) ? result.items : [])
            .filter((i) => clean(i?.name))
            .filter(
              (i, index, rows) =>
                task !== "loot" ||
                (!c.state.bag.some(
                  (a) =>
                    a.name.toLowerCase() === clean(i.name, 64).toLowerCase(),
                ) &&
                  !c.state.cards
                    .find((a) => a.message === m?.id)
                    ?.taken?.includes(clean(i.name, 64).toLowerCase()) &&
                  rows.findIndex(
                    (a) =>
                      clean(a.name, 64).toLowerCase() ===
                      clean(i.name, 64).toLowerCase(),
                  ) === index),
            )
            .slice(0, 20);
          if (task === "loot" && m) {
            await write({
              type: "scan",
              message: m.id,
              text: m.content.slice(-700),
              items,
            });
            if (!mounted(c) || c.form !== form || c.route !== route) return;
          }
          if (!items.length) return notice("No items found");
          c.review = {
            task,
            items,
            source: task === "loot" ? m?.id : undefined,
          };
        } else if (task === "phone") {
          if (!clean(result.body)) throw Error("No reply returned.");
          await write({
            type: "text",
            id: thread,
            body: result.body,
            from:
              clean(result.from) ||
              c.state.threads.find((t) => t.id === thread)?.name,
          });
          if (mounted(c) && c.state.prefs.speak) c.speak(result.body);
        } else if (task === "thought" || task === "living") {
          if (!clean(result.body)) throw Error("No text returned.");
          const old = c.state.cards.find(
            (x) =>
              x.message === m.id && x.text === m.content.slice(-700).trim(),
          );
          await write({
            type: "snapshot",
            message: m.id,
            text: m.content.slice(-700),
            thought: task === "thought" ? result.body : old?.thought,
            ambient: task === "living" ? result.body : old?.ambient,
          });
        } else if (task === "diary" || task === "arc") {
          c.edit("note", {
            title: clean(result.title),
            body: clean(result.body, 6000),
            kind: task === "arc" ? "Arc" : "Diary",
            range: range?.map((m) => m.id),
            folded: !!range,
            pinned: false,
          });
        } else if (task === "vendor") {
          if (
            !clean(result.name) ||
            !Array.isArray(result.wares) ||
            !result.wares.some((w) => clean(w?.name))
          )
            throw Error("No shop details returned. Try again.");
          c.review = {
            task,
            action: {
              type: "vendor",
              name: clean(result.name),
              wares: (Array.isArray(result.wares) ? result.wares : []).filter(
                (w) => clean(w?.name),
              ),
            },
          };
        } else {
          // Generated data can prefill a new form, never select an existing ID.
          const fields = {
            cast: ["name", "role", "place", "status", "lens", "bond"],
            place: ["name", "region", "area", "detail", "present", "key"],
            quest: ["name", "detail", "reward"],
          }[task];
          const value = Object.fromEntries(
            fields
              .filter((k) => ["string", "number"].includes(typeof result[k]))
              .map((k) => [k, result[k]]),
          );
          if (task === "cast")
            value.stats = Array.isArray(result.stats)
              ? result.stats.filter((x) => clean(x?.name))
              : [];
          c.edit(task, value);
        }
      });
    }
    Object.assign(c, {
      go,
      changed,
      notify: notice,
      showError,
      ai,
      ctx,
      edit(kind, value = {}) {
        if (c.busy && kind === "settings") return;
        c.form = { kind, value };
        c.notice = "";
        c.error = "";
        changed();
      },
      commit(action, after) {
        return run("Saving…", () => write(action, after));
      },
      stage(t) {
        try {
          stage(t);
        } catch (e) {
          showError(e);
        }
      },
      image(prompt) {
        return run("Illustrating…", async () => {
          const r = await rpc(c, "image", { prompt });
          if (mounted(c))
            await write({ type: "art", url: r.url, name: prompt });
        });
      },
      speak(text) {
        try {
          if (!ctx.tts) throw Error("Speech output unavailable.");
          Promise.resolve(ctx.tts.speak({ text })).catch(showError);
        } catch (e) {
          showError(e);
        }
      },
      dictate(done) {
        try {
          if (recording) {
            recording.stop().catch(showError);
            return;
          }
          if (!ctx.stt) throw Error("Speech input unavailable.");
          const thread = c.thread,
            rec = (recording = ctx.stt.start({ continuous: false }));
          c.listening = true;
          changed();
          rec.ready.catch(showError);
          rec.result
            .then((r) => {
              if (
                mounted(c) &&
                recording === rec &&
                c.thread === thread &&
                c.route === "Phone"
              )
                done(r.text);
            })
            .catch((e) => {
              if (e.name !== "AbortError") showError(e);
            })
            .finally(() => {
              if (recording === rec) {
                recording = null;
                c.listening = false;
                changed();
              }
            });
        } catch (e) {
          showError(e);
        }
      },
      analyze(id = c.latest?.id) {
        if (!id || c.busy || c.reading) return;
        c.retry = null;
        return run("Reading campaign…", async () => {
          await rpc(c, "run", { id });
        });
      },
      reload: open,
    });
    return c;
  }
  function readTurns(c) {
    c.turns = messages(ctx);
    c.latest = c.turns
      .slice()
      .reverse()
      .find((t) => t.role === "assistant");
  }
  async function open() {
    if (dead) return;
    recording?.cancel();
    recording = null;
    const active = ctx.state.get("chat.active") || {};
    for (const request of pending.values())
      request.finish({ error: "Chat changed" });
    const c = (session = create(active));
    changed();
    if (!c.chat) return;
    try {
      const data = await rpc(c, "open", { characterId: c.character });
      if (!mounted(c)) return;
      c.card = data.card || {};
      c.state = data.state;
      c.undo = data.undo;
      c.error = data.warning;
      c.missing = data.missing || [];
      readTurns(c);

      try {
        c.profiles = (await ctx.connections.list()).map((x) => ({
          id: x.id,
          name: x.name || x.model,
        }));
      } catch {
        c.profiles = [];
      }
      if (mounted(c)) changed();
    } catch (e) {
      c.showError(e);
    }
  }
  function sync(event, p = {}) {
    const c = session;
    if (!c?.state || (p?.chatId && p.chatId !== c.chat)) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!mounted(c)) return;
      readTurns(c);
      changed();
    }, 700);
  }
  cleanups.push(
    ctx.state.subscribe("chat.active", (a) => {
      if (
        !session ||
        session.chat !== a?.chatId ||
        session.character !== a?.characterId
      )
        open();
    }),
  );
  for (const k of [
    "MESSAGE_SENT",
    "MESSAGE_EDITED",
    "MESSAGE_SWIPED",
    "SWIPE_EDITED",
    "MESSAGE_DELETED",
    "GENERATION_ENDED",
    "CHARACTER_MESSAGE_RENDERED",
  ])
    cleanups.push(ctx.events.on(k, (p) => sync(k, p)));
  open();
  return {
    get current() {
      return session;
    },
    watch(fn) {
      sinks.add(fn);
      fn();
      return () => sinks.delete(fn);
    },
    close() {
      dead = true;
      clearTimeout(timer);
      clearTimeout(toast);
      recording?.cancel();
      for (const stop of cleanups) stop?.();
      for (const job of pending.values())
        job.finish({ error: "Extension closed" });
      sinks.clear();
    },
  };
}
