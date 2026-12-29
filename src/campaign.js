// The worker owns state. Commands are shared by manual controls and reviewed model suggestions.
export const slots = ["Head", "Body", "Hands", "Feet", "Weapon", "Charm"];
export const kinds = [
  "Gear",
  "Supply",
  "Food",
  "Remedy",
  "Material",
  "Treasure",
];
export const metrics = ["hp", "mana", "energy", "hunger"];
export const modules = [
  "Inventory",
  "Quests",
  "Hero",
  "Market",
  "Atlas",
  "Dungeon",
  "Cast",
  "Journal",
  "Phone",
  "Games",
];
export const clean = (s, max = 150) =>
  typeof s === "string" ? s.trim().slice(0, max) : "";
export const num = (n, min = 0, max = 99999) =>
  Math.min(max, Math.max(min, Math.round(Number(n) || 0)));
const meter = (n) => num(n, 0, 100);
const name = (s) => {
  const n = clean(s, 64);
  if (!n) throw Error("Enter a name.");
  return n;
};
const requireThat = (ok, msg) => {
  if (!ok) throw Error(msg);
};
const get = (list, id) => {
  const found = list.find((i) => i.id === id);
  requireThat(found, "That entry no longer exists.");
  return found;
};
export function weight(s) {
  return Math.round(s.bag.reduce((v, i) => v + i.weight, 0) * 10) / 10;
}
export function item(p) {
  const kind = kinds.includes(p.kind) ? p.kind : "Supply";
  return {
    name: name(p.name),
    kind,
    weight: num(Number(p.weight ?? 1) * 10, 0, 9999) / 10,
    price: num(p.price ?? 5),
    power: num(p.power ?? 10, 1, 100),
    condition: meter(p.condition ?? 100),
    slot: kind === "Gear" && slots.includes(p.slot) ? p.slot : "",
    detail: clean(p.detail, 500),
  };
}
const stock = [
  ["Rye bread", "Food", 3, 0.3, 18],
  ["Healing tonic", "Remedy", 8, 0.5, 25],
  ["Iron ore", "Material", 5, 1, 5],
  ["Scout blade", "Gear", 18, 2, 9, "Weapon"],
  ["Leather coat", "Gear", 16, 3, 7, "Body"],
  ["Brass key", "Supply", 6, 0.1, 1],
];
export function fresh() {
  return {
    schema: 2,
    revision: 0,
    next: 10,
    coins: 25,
    capacity: 50,
    bag: [],
    quests: [],
    hero: {
      hp: 100,
      mana: 100,
      energy: 100,
      hunger: 100,
      xp: 0,
      skills: [],
      effects: [],
    },
    scene: {
      location: "",
      date: "",
      time: "",
      weather: "",
      present: "",
      occasion: "",
      mood: "",
    },
    places: [],
    vendors: [
      {
        id: "1",
        name: "Wayfarer",
        wares: stock.map(([name, kind, price, weight, power, slot], i) => ({
          ...item({ name, kind, price, weight, power, slot }),
          id: String(i + 2),
        })),
      },
    ],
    cast: [],
    notes: [],
    threads: [],
    cards: [],
    art: [],
    run: null,
    log: [],
    roll: null,
    prefs: {
      inject: true,
      inline: true,
      auto: false,
      profile: "",
      language: "English",
      hidden: [],
      depth: 8,
      guide: "",
      trackers: [],
    },
  };
}
export function migrate(old, chat) {
  const s = fresh(),
    settings = old?.settings || {},
    engine = settings.tavern_rpg_engine,
    game = engine?.chatStates?.[chat],
    v = settings.rpg_vitals?.chatStates?.[chat];
  const gear = settings.rpg_equipment?.chatStates?.[chat]?.slots;
  const diary = settings.rpg_diary?.chatStates?.[chat];
  const atlas = settings.rpg_map_engine?.mapStates?.[chat];
  const threads = settings.rpg_phone?.threads;
  const arr = (a) => (Array.isArray(a) ? a : []);
  let budget = 220000,
    limited = false;
  function append(list, obj) {
    const cost = JSON.stringify(obj).length + 18;
    if (cost > budget) {
      limited = true;
      return;
    }
    budget -= cost;
    const row = { ...obj, id: String(s.next++) };
    list.push(row);
    return row;
  }
  if (game) {
    s.coins = num(game.coins);
    s.capacity = num(engine.carryCapacity || 50, 1);
    for (const p of arr(game.inventory))
      if (clean(p?.name)) {
        const kind =
          {
            food: "Food",
            consumable: "Remedy",
            armor: "Gear",
            weapon: "Gear",
            clothing: "Gear",
            material: "Material",
          }[p.type] || "Supply";
        append(
          s.bag,
          item({
            ...p,
            detail: p.desc,
            kind,
            power: p.heal || p.attack || p.food,
            condition: p.dur,
          }),
        );
      }
    const q = game.activeEvent;
    if (clean(q?.desc))
      append(s.quests, {
        name: clean(q.desc, 60),
        detail: clean(q.desc, 1200),
        status: q.status === "accepted" ? "active" : "offered",
        reward: 0,
      });
  }
  if (v)
    Object.assign(s.hero, {
      hp: meter(((v.hp ?? 100) * 100) / (v.maxHp || 100)),
      mana: meter(v.mana ?? 100),
      hunger: meter(v.hunger ?? 100),
      energy: meter(100 - (v.fatigue || 0)),
      xp: num(v.xp),
    });
  for (const [key, slot] of Object.entries({
    head: "Head",
    top: "Body",
    bottom: "Body",
    boots: "Feet",
    accessory: "Charm",
    weapon: "Weapon",
  })) {
    const p = gear?.[key];
    if (!clean(p?.name)) continue;
    const condition = p.broken
      ? 0
      : meter((100 * (p.dur ?? p.max ?? 100)) / (p.max || 100));
    append(s.bag, {
      ...item({
        ...p,
        slot,
        kind: "Gear",
        detail: p.desc,
        power: p.attack || p.armor,
        condition,
      }),
      equipped: key !== "bottom" && !!condition,
    });
  }
  const note = (title, body, date = "", kind = "Diary") => {
    if (clean(body))
      append(s.notes, {
        title: clean(title, 64) || "Imported entry",
        body: clean(body, 6000),
        date: clean(date, 60),
        kind,
        pinned: false,
      });
  };
  note("Story so far", diary?.summary, "", "Arc");
  note("Notes", diary?.notes, "", "Memory");
  for (const e of arr(diary?.entries))
    note(e?.title || e?.loc || e?.date, e?.text, e?.date);
  for (const e of arr(diary?.events))
    note(e?.title || e?.name, e?.text || e?.desc, e?.date, "Event");
  for (const map of arr(atlas?.maps))
    for (const b of arr(map?.blocks))
      for (const l of arr(b?.locations)) {
        const rooms = arr(l?.sublocs);
        for (const room of rooms.length ? rooms : [l])
          if (clean(room?.name))
            append(s.places, {
              name: clean(room.name, 64),
              region: clean(map.name),
              area: [clean(b.name), rooms.length && clean(l.name)]
                .filter(Boolean)
                .join(" / "),
              detail: clean(room.desc || room.description, 1200),
              present: "",
              key: "",
            });
      }
  for (const [key, rows] of Object.entries(threads || {})) {
    const messages = arr(rows).filter((m) => clean(m?.text));
    if (!messages.length) continue;
    const speaker =
      clean(
        messages.find((m) => m.who !== "user" && clean(m.name))?.name,
        64,
      ) ||
      clean(key, 64) ||
      "Contact";
    const t = append(s.threads, {
      name: speaker,
      members: "",
      topic: "",
      messages: [],
    });
    if (t)
      for (const m of messages)
        append(t.messages, {
          from: m.who === "user" ? "You" : clean(m.name, 64) || speaker,
          text: clean(m.text, 6000),
        });
  }
  s.log.push(
    "Imported available 0.1 data. The original save is untouched." +
      (limited ? " Some entries exceeded the import limit." : ""),
  );
  return s;
}
export function person(p) {
  return {
    name: name(p.name),
    role: clean(p.role),
    bond: meter(p.bond ?? 50),
    status: clean(p.status),
    lens: clean(p.lens, 2200),
    relationship: clean(p.relationship),
    outfit: clean(p.outfit),
    place: clean(p.place),
    stats: (Array.isArray(p.stats) ? p.stats : [])
      .filter((t) => clean(t?.name))
      .slice(0, 8)
      .map((t) => ({ name: name(t.name), value: meter(t.value) })),
  };
}
function setScene(s, value) {
  const scene = fresh().scene;
  for (const key of Object.keys(scene)) scene[key] = clean(value[key], 220);
  scene.fields = s.prefs.trackers.map((n, i) => ({
    name: n,
    value: clean(value.fields?.[i]?.value, 140),
  }));
  s.scene = scene;
}
export function apply(original, p, random = Math.random) {
  const s = structuredClone(original),
    h = s.hero;
  const id = () => String(s.next++),
    dice = (n) => Math.floor(random() * n) + 1;
  const spend = (n) => {
    requireThat(s.coins >= n, "Not enough coins.");
    s.coins -= n;
  };
  const add = (raw, equip = false) => {
    const i = { ...item(raw), id: id(), equipped: equip };
    requireThat(
      weight(s) + i.weight <= s.capacity + 0.001,
      "Backpack full. Raise capacity in Settings or free some space.",
    );
    s.bag.push(i);
    return i;
  };
  const remove = (i) => {
    s.bag = s.bag.filter((x) => x !== i);
  };
  const update = (list, value) => {
    if (p.id) Object.assign(get(list, p.id), value);
    else list.push({ ...value, id: id() });
  };
  function tick() {
    h.hunger = meter(h.hunger - 3);
    h.energy = meter(h.energy - 2);
    if (!h.hunger) h.hp = meter(h.hp - 4);
    h.effects = h.effects.filter((e) => --e.turns > 0);
  }
  let log = "",
    draft = "";
  switch (p.type) {
    case "settings": {
      const a = p.value;
      s.capacity = num(a.capacity, 1, 9999);
      s.prefs = {
        rules: a.rules || s.prefs.rules,
        speak: !!a.speak,
        inject: !!a.inject,
        auto: !!a.auto,
        inline: !!a.inline,
        profile: clean(a.profile),
        depth: num(a.depth, 1, 30),
        language: name(a.language),
        guide: clean(a.guide, 1500),
        hidden: modules.filter((m) => a.hidden.includes(m)),
        trackers: a.trackers.map((t) => name(t)).slice(0, 8),
      };
      s.scene.fields = s.prefs.trackers.map((name) => ({
        name,
        value: s.scene.fields?.find((f) => f.name === name)?.value || "",
      }));
      log = "Settings updated";
      break;
    }
    case "auto":
      s.prefs.auto = !!p.enabled;
      log = p.enabled ? "Auto RPG enabled for new replies" : "Auto RPG paused";
      break;
    case "scan": {
      let card = s.cards.find(
        (a) => a.message === p.message && a.text === clean(p.text, 700),
      );
      if (!card) {
        card = {
          id: id(),
          message: name(p.message),
          text: clean(p.text, 700),
          scene: {},
          people: [],
        };
        s.cards = [
          card,
          ...s.cards.filter((a) => a.message !== card.message),
        ].slice(0, 50);
      }
      requireThat(!card.scanned, "This reply has already been searched.");
      card.loot = p.items.slice(0, 20).map((i) => ({ ...item(i), id: id() }));
      card.scanned = true;
      break;
    }
    case "pickup": {
      const card = get(s.cards, p.id);
      const found = get(card.loot || [], p.other);
      add(found);
      card.taken = [...(card.taken || []), found.name.toLowerCase()];
      card.loot = card.loot.filter((i) => i !== found);
      log = "Packed " + found.name;
      break;
    }
    case "decline": {
      const q = get(s.quests, p.id);
      requireThat(["offered", "active"].includes(q.status), "Quest closed.");
      q.status = q.status === "active" ? "failed" : "declined";
      log = q.name + " · " + q.status;
      break;
    }
    case "readThread":
      get(s.threads, p.id).unread = false;
      break;
    case "scene": {
      setScene(s, p.value);
      log = "Scene updated";
      break;
    }
    case "snapshot": {
      const card = {
        message: name(p.message),
        text: clean(p.text, 700),
        thought: clean(p.thought, 1200),
        ambient: clean(p.ambient, 750),
        id: id(),
      };
      if (p.value) setScene(s, p.value);
      const previousCard = s.cards.find(
        (c) => c.message === card.message && c.text === card.text,
      );
      if (previousCard)
        for (const field of [
          "loot",
          "taken",
          "scanned",
          "letter",
          "vitals",
          "auto",
          "changes",
        ])
          card[field] = previousCard[field];
      card.scene = structuredClone(
        p.value || !previousCard?.scene?.location
          ? s.scene
          : previousCard.scene,
      );
      if (p.people)
        for (const a of p.people.slice(0, 10)) {
          const existing = s.cast.find(
            (x) => x.name.toLowerCase() === clean(a.name).toLowerCase(),
          );
          const next = person({ ...existing, ...a, lens: existing?.lens });
          if (existing) Object.assign(existing, next);
          else s.cast.push({ ...next, id: id() });
        }
      const present = p.people?.length
        ? s.cast.filter((a) => p.people.some((b) => b.name === a.name))
        : s.cast.filter((a) => s.scene.present.includes(a.name));
      card.people =
        (!p.value ? previousCard?.people : null) ??
        present
          .slice(0, 10)
          .map(
            ({
              name,
              bond,
              status,
              stats,
              role,
              place,
              relationship,
              outfit,
            }) => ({
              role,
              place,
              relationship,
              outfit,
              name,
              bond,
              status,
              stats,
            }),
          );
      s.cards = [
        card,
        ...s.cards.filter((c) => c.message !== card.message),
      ].slice(0, 50);
      log = "Scene recorded";
      break;
    }
    case "add": {
      const source = p.source
        ? s.cards.find((c) => c.message === p.source)
        : null;
      for (const x of p.items.slice(0, 40)) {
        const key = name(x.name).toLowerCase();
        if (source) {
          requireThat(
            !source.taken?.includes(key),
            "Already claimed on this reply.",
          );
          source.taken = [...(source.taken || []), key];
          source.loot = source.loot?.filter(
            (i) => i.name.toLowerCase() !== key,
          );
        }
        add(x);
      }
      log = "Packed " + p.items.map((i) => i.name).join(", ");
      break;
    }
    case "editItem": {
      const i = get(s.bag, p.id),
        next = item(p);
      requireThat(
        weight(s) - i.weight + next.weight <= s.capacity + 0.001 ||
          next.weight <= i.weight,
        "Backpack full.",
      );
      const equipped =
        i.equipped && i.slot === next.slot && next.kind === "Gear";
      Object.assign(i, next, { equipped });
      log = "Updated " + i.name;
      break;
    }
    case "gear": {
      const i = get(s.bag, p.id);
      if (p.action === "drop") {
        remove(i);
        log = "Discarded " + i.name;
      } else if (p.action === "sell") {
        remove(i);
        const value = Math.floor((i.price * i.condition) / 200);
        s.coins += value;
        log = "Sold " + i.name + " for " + value;
      } else if (p.action === "equip") {
        requireThat(
          i.kind === "Gear" && i.condition,
          "Repair broken gear before equipping.",
        );
        if (i.equipped) {
          i.equipped = false;
          log = "Removed " + i.name;
        } else {
          const slot = slots.includes(p.slot) ? p.slot : i.slot || "Weapon";
          for (const x of s.bag) if (x.slot === slot) x.equipped = false;
          Object.assign(i, { equipped: true, slot });
          log = "Equipped " + i.name;
        }
      } else if (p.action === "repair") {
        const n = Math.ceil((100 - i.condition) / 10);
        spend(n);
        i.condition = 100;
        log = "Repaired " + i.name + " for " + n;
      } else if (p.action === "use") {
        requireThat(i.condition, "This item is broken.");
        if (i.kind === "Food") h.hunger = meter(h.hunger + i.power);
        if (i.kind === "Remedy") h.hp = meter(h.hp + i.power);
        if (i.kind === "Gear") {
          i.condition = meter(i.condition - 5);
          if (!i.condition) i.equipped = false;
        } else remove(i);
        draft = "I use " + i.name + ".";
        log = "Used " + i.name;
      } else throw Error("Unknown item action.");
      break;
    }
    case "craft": {
      const i = get(s.bag, p.id),
        m = get(s.bag, p.other);
      requireThat(i !== m, "Choose two different items.");
      remove(m);
      i.name = name(p.name);
      i.power = meter(i.power + Math.ceil(m.power / 2));
      i.price += m.price;
      i.condition = 100;
      log = "Crafted " + i.name + " with " + m.name;
      h.xp += 5;
      break;
    }
    case "hero": {
      for (const k of metrics) h[k] = meter(p[k]);
      h.xp = num(p.xp);
      s.coins = num(p.coins);
      log = "Hero updated";
      break;
    }
    case "rest":
      tick();
      h.energy = 100;
      h.mana = 100;
      h.hp = meter(h.hp + 25);
      log = "Rested and recovered";
      break;
    case "effect":
      h.effects.push({
        id: id(),
        name: name(p.name),
        turns: num(p.turns, 1, 99),
      });
      log = "Effect added";
      break;
    case "skill":
      update(h.skills, {
        name: name(p.name),
        bonus: num(p.bonus, -10, 20),
        cost: meter(p.cost),
      });
      log = "Skill saved";
      break;
    case "roll": {
      const skill = p.id ? get(h.skills, p.id) : null,
        faces = [4, 6, 8, 10, 12, 20, 100].includes(p.faces) ? p.faces : 20;
      requireThat(h.mana >= (skill?.cost || 0), "Rest to restore mana.");
      h.mana -= skill?.cost || 0;
      const value = dice(faces),
        bonus = skill?.bonus || 0;
      s.roll = { value, faces, bonus, total: value + bonus };
      log = (skill?.name || "Roll") + " · d" + faces + " → " + (value + bonus);
      break;
    }
    case "tick":
      tick();
      log = "One turn passed";
      break;
    case "quest":
      update(s.quests, {
        name: name(p.name),
        detail: clean(p.detail, 1200),
        reward: num(p.reward),
        status: "offered",
      });
      log = "New offer: " + p.name;
      break;
    case "advance": {
      const q = get(s.quests, p.id);
      if (q.status === "active") {
        if (q.rewardItem) add(q.rewardItem);
        q.status = "complete";
        s.coins += q.reward;
        h.xp += 20;
        log =
          "Completed " +
          q.name +
          " · +" +
          q.reward +
          " coins" +
          (q.rewardItem ? " · " + q.rewardItem.name : "");
      } else {
        requireThat(q.status === "offered", "Already complete.");
        q.status = "active";
        draft = "I accept the quest: " + q.name + ".";
        log = "Accepted " + q.name;
      }
      break;
    }
    case "vendor":
      update(s.vendors, {
        name: name(p.name),
        wares: p.wares.slice(0, 24).map((x) => ({ ...item(x), id: id() })),
      });
      log = "Merchant added";
      break;
    case "buy": {
      const i = get(get(s.vendors, p.id).wares, p.other);
      spend(i.price);
      add(i);
      log = "Bought " + i.name;
      break;
    }
    case "place": {
      const entry = {
        name: name(p.name),
        region: clean(p.region),
        area: clean(p.area),
        detail: clean(p.detail, 1200),
        key: clean(p.key),
        present: clean(p.present),
      };
      update(s.places, entry);
      log = "Mapped " + entry.name;
      break;
    }
    case "travel": {
      const a = get(s.places, p.id);
      requireThat(
        !a.key ||
          s.bag.some((i) => i.name.toLowerCase() === a.key.toLowerCase()),
        "Requires " + a.key,
      );
      s.scene.location = [a.region, a.area, a.name].filter(Boolean).join(" / ");
      s.scene.present = a.present;
      tick();
      draft = "I travel to " + s.scene.location + ". " + a.detail;
      log = "Arrived at " + a.name;
      break;
    }
    case "cast":
      update(s.cast, person(p));
      log = "Updated " + p.name;
      break;
    case "note": {
      const range =
        p.kind === "Arc" && Array.isArray(p.range)
          ? [
              ...new Set(
                p.range.filter(
                  (id) => typeof id === "string" && id && id.length <= 128,
                ),
              ),
            ].slice(0, 30)
          : [];
      const folded = !!p.folded && !!range.length;
      if (folded)
        requireThat(
          !s.notes.some(
            (n) =>
              n.id !== p.id &&
              n.folded &&
              n.range.some((id) => range.includes(id)),
          ),
          "Those turns are in a folded arc. Unfold it first.",
        );
      update(s.notes, {
        title: name(p.title),
        body: nameLong(p.body),
        kind: clean(p.kind) || "Diary",
        date: clean(p.date, 60),
        pinned: !!p.pinned && !folded,
        range,
        folded,
      });
      log = "Saved " + p.title;
      break;
    }
    case "thread":
      update(s.threads, {
        name: name(p.name),
        members: clean(p.members, 250),
        topic: clean(p.topic, 300),
        messages: p.id ? get(s.threads, p.id).messages : [],
      });
      log = p.id ? "Thread updated" : "New thread";
      break;
    case "editText": {
      const t = get(s.threads, p.id),
        m = get(t.messages, p.other);
      if (p.remove) t.messages = t.messages.filter((a) => a !== m);
      else m.text = nameLong(p.body);
      log = p.remove ? "Message removed" : "Message updated";
      break;
    }
    case "text": {
      const thread = get(s.threads, p.id);
      thread.messages.push({
        id: id(),
        from: name(p.from),
        text: nameLong(p.body),
      });
      log = "Message in " + thread.name;
      break;
    }
    case "react": {
      const m = get(get(s.threads, p.id).messages, p.other);
      m.liked = !m.liked;
      break;
    }
    case "art": {
      requireThat(
        /^\/api\/v1\/image-gen\/results\/[a-zA-Z0-9_.-]+$/.test(p.url),
        "No saved image returned.",
      );
      s.art.unshift({ url: p.url, name: name(p.name), id: id() });
      log = "Illustration saved";
      break;
    }
    case "delete": {
      requireThat(
        [
          "cast",
          "quests",
          "places",
          "threads",
          "vendors",
          "notes",
          "art",
          "cards",
        ].includes(p.list),
        "Invalid list.",
      );
      const a = get(s[p.list], p.id);
      s[p.list] = s[p.list].filter((x) => x !== a);
      log = "Removed " + (a.name || a.title || "entry");
      break;
    }
    case "dungeon": {
      const run = s.run;
      if (p.move === "enter") {
        requireThat(!run && h.hp > 0, "Rest first or finish your run.");
        s.run = { floor: 1, enemy: "Sentinel", hp: 18, purse: 0 };
        log = "Entered the dream";
      } else {
        requireThat(run, "Start a run first.");
        if (p.move === "leave") {
          s.coins += run.purse;
          log = "Escaped with " + run.purse + " coins";
          s.run = null;
          break;
        }
        requireThat(
          ["strike", "spell", "guard"].includes(p.move),
          "Invalid move",
        );
        const gear = s.bag.filter((i) => i.equipped);
        const attack = gear.find((i) => i.slot === "Weapon")?.power || 0;
        const shield = gear
          .filter((i) => i.slot !== "Weapon")
          .reduce((n, i) => n + i.power, 0);
        if (p.move === "spell") {
          requireThat(h.mana >= 12, "You need 12 mana.");
          h.mana -= 12;
        }
        const hit =
          p.move === "spell"
            ? 16 + dice(8)
            : p.move === "guard"
              ? 3
              : dice(10) + 3 + attack;
        run.hp -= hit;
        tick();
        const loss =
          run.hp <= 0
            ? 0
            : Math.max(
                0,
                dice(8) +
                  run.floor -
                  Math.floor(shield / 4) -
                  (p.move === "guard" ? 8 : 0),
              );
        h.hp = meter(h.hp - loss);
        for (const i of gear) {
          i.condition = meter(i.condition - 3);
          if (!i.condition) i.equipped = false;
        }
        log = "Hit for " + hit + " · lost " + loss + " HP";
        if (!h.hp) {
          s.run = null;
          log = "Dream ended · purse lost";
        } else if (run.hp <= 0) {
          run.purse += 10 * run.floor;
          h.xp += 15;
          run.floor++;
          run.enemy = ["Warden", "Shade", "Serpent", "Golem"][dice(4) - 1];
          run.hp = 14 + run.floor * 6;
          log = "Cleared floor " + (run.floor - 1);
        }
      }
      break;
    }
    default:
      throw Error("Unknown campaign action.");
  }
  if (log) log = clean(log, 250);
  if (log) s.log = [log, ...s.log].slice(0, 32);
  s.revision = original.revision + 1;
  while (s.cards.length > 1 && JSON.stringify(s).length >= 350000)
    s.cards.pop();
  requireThat(
    JSON.stringify(s).length < 350000,
    "Campaign storage limit reached. Remove old entries.",
  );
  return { s, draft, log };
}
function nameLong(value) {
  const v = clean(value, 6000);
  requireThat(v, "Text is required.");
  return v;
}
