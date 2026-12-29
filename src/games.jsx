import { Chess } from "chess.js";
import { useState } from "preact/hooks";
import { RotateCcw, MessageCircle, Sparkles } from "lucide-preact";
export const names = [
  "Chess",
  "Blackjack",
  "Tic-tac-toe",
  "Battleship",
  "Poker",
  "Whist",
  "Pig",
  "Rock paper scissors",
  "Spin the bottle",
];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
function shuffle(a) {
  for (let i = a.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const deck = () => shuffle(Array.from({ length: 52 }, (_, i) => i));
const rank = (n) => n % 13;
const suit = (n) => Math.floor(n / 13);
const face = (n) => "23456789TJQKA"[rank(n)] + "♠♥♦♣"[suit(n)];
const total = (cards) => {
  let t = cards.reduce((s, n) => s + Math.min(rank(n) + 2, 10), 0);
  for (const n of cards) if (rank(n) === 12 && t > 21) t -= 9;
  return t;
};
function poker(hand) {
  const sorted = hand.map(rank).sort((a, b) => b - a);
  const count = (n) => sorted.filter((x) => x === n).length;
  const unique = [...new Set(sorted)].sort(
    (a, b) => count(b) - count(a) || b - a,
  );
  const flush = hand.every((n) => suit(n) === suit(hand[0])),
    wheel = sorted.join() === "12,3,2,1,0";
  const straight =
    unique.length === 5 && (wheel || sorted[0] - sorted[4] === 4);
  const groups = unique.map(count).join("");
  const level =
    straight && flush
      ? 8
      : groups === "41"
        ? 7
        : groups === "32"
          ? 6
          : flush
            ? 5
            : straight
              ? 4
              : groups === "311"
                ? 3
                : groups === "221"
                  ? 2
                  : groups === "2111"
                    ? 1
                    : 0;
  return {
    score: (wheel ? [3] : unique).reduce(
      (s, n, i) => s + n * 14 ** (4 - i),
      level * 14 ** 5,
    ),
    label: [
      "High card",
      "Pair",
      "Two pair",
      "Trips",
      "Straight",
      "Flush",
      "Full house",
      "Four of a kind",
      "Straight flush",
    ][level],
  };
}
function fleet() {
  const taken = [];
  for (const len of [3, 2, 2]) {
    const options = [];
    for (let i = 0; i < 36; i++)
      for (const delta of [1, 6]) {
        const ship = Array.from({ length: len }, (_, j) => i + delta * j);
        if (
          ship.at(-1) < 36 &&
          (delta !== 1 || (i % 6) + len <= 6) &&
          ship.every((x) => !taken.includes(x))
        )
          options.push(ship);
      }
    taken.push(...pick(options));
  }
  return taken;
}
function newGame(name) {
  const d = deck(),
    size = name === "Blackjack" ? 2 : 5;
  return {
    name,
    board: new Chess(),
    cells: Array(9).fill(""),
    deck: d,
    hand: d.splice(0, size),
    cpu: d.splice(0, size),
    held: [],
    score: 0,
    other: 0,
    pot: 0,
    mine: fleet(),
    theirs: fleet(),
    attacks: [],
    defense: [],
    msg: "Your move.",
  };
}
export function Games({ c }) {
  const [, draw] = useState(0);
  const g = c.game,
    refresh = () => draw((i) => i + 1);
  function start(n) {
    c.game = n ? newGame(n) : null;
    refresh();
  }
  if (!g)
    return (
      <>
        <p>
          Local matches against the computer. Progress lasts while this chat
          stays open.
        </p>
        <div class="grid">
          {names.map((n) => (
            <button class="tile" onClick={() => start(n)}>
              {n}
            </button>
          ))}
        </div>
      </>
    );
  const end = (x, y) => {
    g.done = x > y ? "You win" : x < y ? "Opponent wins" : "Draw";
  };
  const button = (text, fn, off = false) => (
    <button
      disabled={off || !!g.done}
      onClick={() => {
        g.reaction = "";
        fn();
        refresh();
      }}
    >
      {text}
    </button>
  );
  let view;
  if (g.name === "Chess") {
    const b = g.board;
    function move(square) {
      if (
        g.sel &&
        b.moves({ square: g.sel, verbose: true }).some((x) => x.to === square)
      ) {
        g.reaction = "";
        b.move({ from: g.sel, to: square, promotion: "q" });
        g.sel = null;
        if (!b.isGameOver()) {
          const moves = b.moves({ verbose: true });
          const opp =
            pick(moves.filter((m) => m.san.endsWith("#"))) ||
            pick(moves.filter((m) => m.captured)) ||
            pick(moves);
          b.move(opp.san);
          g.msg = "Black played " + opp.san + (b.isCheck() ? " · Check" : "");
        }
        if (b.isGameOver())
          end(b.isCheckmate() ? (b.turn() === "w" ? -1 : 1) : 0, 0);
      } else g.sel = b.get(square)?.color === "w" ? square : null;
      refresh();
    }
    const moves = g.sel
      ? b.moves({ square: g.sel, verbose: true }).map((x) => x.to)
      : [];
    view = (
      <>
        <div class="chess">
          {b
            .board()
            .flat()
            .map((piece, i) => {
              const sq = "abcdefgh"[i % 8] + (8 - Math.floor(i / 8));
              return (
                <button
                  aria-label={sq}
                  disabled={!!g.done}
                  class={(i + Math.floor(i / 8)) % 2 ? "dark" : ""}
                  data-hit={g.sel === sq || moves.includes(sq)}
                  onClick={() => move(sq)}
                >
                  {piece
                    ? (piece.color === "w" ? "♔♕♖♗♘♙" : "♚♛♜♝♞♟")[
                        "kqrbnp".indexOf(piece.type)
                      ]
                    : ""}
                </button>
              );
            })}
        </div>
        <p>
          White to move. Tap a piece, then its destination. Pawns promote to
          queens.
        </p>
      </>
    );
  } else if (g.name === "Tic-tac-toe") {
    const lines = ["012", "345", "678", "036", "147", "258", "048", "246"];
    const win = (t) => lines.some((l) => [...l].every((i) => g.cells[i] === t));
    view = (
      <div class="nine">
        {g.cells.map((v, i) =>
          button(
            v || "·",
            () => {
              g.cells[i] = "X";
              if (win("X")) return end(1, 0);
              const free = g.cells.flatMap((x, j) => (x ? [] : [j]));
              if (!free.length) return end(0, 0);
              const best = (t) =>
                free.find((j) => {
                  g.cells[j] = t;
                  const w = win(t);
                  g.cells[j] = "";
                  return w;
                });
              g.cells[best("O") ?? best("X") ?? pick(free)] = "O";
              if (win("O")) end(0, 1);
            },
            !!v,
          ),
        )}
      </div>
    );
  } else if (g.name === "Battleship") {
    function board(ships, hits, own) {
      return (
        <div class="sea">
          {Array.from({ length: 36 }, (_, i) =>
            button(
              hits.includes(i)
                ? ships.includes(i)
                  ? "✸"
                  : "·"
                : own && ships.includes(i)
                  ? "■"
                  : "~",
              () => {
                hits.push(i);
                if (ships.every((x) => hits.includes(x))) return end(1, 0);
                g.defense.push(
                  pick(
                    Array.from({ length: 36 }, (_, n) => n).filter(
                      (x) => !g.defense.includes(x),
                    ),
                  ),
                );
                if (g.mine.every((x) => g.defense.includes(x))) end(0, 1);
              },
              own || hits.includes(i),
            ),
          )}
        </div>
      );
    }
    view = (
      <>
        <p>Target grid · Sink three ships (3, 2, 2)</p>
        {board(g.theirs, g.attacks, false)}
        <p>Your fleet</p>
        {board(g.mine, g.defense, true)}
      </>
    );
  } else if (g.name === "Rock paper scissors") {
    const tools = ["Rock", "Paper", "Scissors"];
    view = (
      <div class="actions">
        {tools.map((t, i) =>
          button(t, () => {
            const j = pick([0, 1, 2]);
            g.msg = t + " vs " + tools[j];
            end([0, 1, -1][(i - j + 3) % 3], 0);
          }),
        )}
      </div>
    );
  } else if (g.name === "Spin the bottle") {
    const cast = c.state.prefs.hidden.includes("Cast")
      ? []
      : c.state.cast.map((p) => p.name);
    const players = [...new Set(["You", c.card.name, ...cast].filter(Boolean))];
    if (players.length < 2) players.push("Guest");
    const current = g.current || "You";
    view = (
      <>
        <p>{players.join(" · ")}</p>
        <h2>{current} to spin</h2>
        {button("Spin", () => {
          const other = pick(players.filter((x) => x !== current));
          const prompt = pick([
            "Share a secret",
            "Name your favorite memory",
            "Give a compliment",
            "Tell a tall tale",
            "Ask a question",
          ]);
          g.msg = current + " → " + other + " · " + prompt;
          g.current = other;
        })}
        <button onClick={() => c.stage(g.msg)} disabled={!g.current}>
          Draft prompt
        </button>
      </>
    );
  } else if (g.name === "Pig") {
    const die = () => 1 + Math.floor(Math.random() * 6);
    function cpu() {
      let t = 0;
      while (t < 14 && g.other + t < 50) {
        const r = die();
        if (r === 1) {
          t = 0;
          break;
        }
        t += r;
      }
      g.other += t;
      g.msg += " · Opponent banked " + t;
      if (g.other >= 50) end(0, 1);
    }
    view = (
      <>
        <p>
          First to 50 · You {g.score} / Rival {g.other}
        </p>
        <h2>Pot {g.pot}</h2>
        <div class="actions">
          {button("Roll", () => {
            const r = die();
            g.msg = "Rolled " + r;
            if (r === 1) {
              g.pot = 0;
              cpu();
            } else g.pot += r;
          })}
          {button(
            "Bank",
            () => {
              g.score += g.pot;
              g.msg = "Banked " + g.pot;
              g.pot = 0;
              if (g.score >= 50) end(1, 0);
              else cpu();
            },
            !g.pot,
          )}
        </div>
      </>
    );
  } else if (g.name === "Blackjack") {
    view = (
      <>
        <p>
          Dealer ·{" "}
          {g.done ? g.cpu.map(face).join(" ") : face(g.cpu[0]) + " ?"}{" "}
        </p>
        <h2>
          {g.hand.map(face).join(" ")} · {total(g.hand)}
        </h2>
        <div class="actions">
          {button("Hit", () => {
            g.hand.push(g.deck.pop());
            if (total(g.hand) > 21) end(0, 1);
          })}
          {button("Stand", () => {
            while (total(g.cpu) < 17) g.cpu.push(g.deck.pop());
            end(total(g.hand), total(g.cpu) > 21 ? 0 : total(g.cpu));
          })}
        </div>
      </>
    );
  } else if (g.name === "Poker") {
    view = (
      <>
        <p>Five-card draw · Tap cards to hold.</p>
        <div class="actions">
          {g.hand.map((x, i) =>
            button((g.held.includes(i) ? "✓ " : "") + face(x), () => {
              g.held = g.held.includes(i)
                ? g.held.filter((j) => j !== i)
                : [...g.held, i];
            }),
          )}
        </div>
        {button("Draw & reveal", () => {
          g.hand = g.hand.map((n, i) =>
            g.held.includes(i) ? n : g.deck.pop(),
          );
          const a = poker(g.hand),
            b = poker(g.cpu);
          g.msg =
            a.label + " vs " + b.label + " · " + g.cpu.map(face).join(" ");
          end(a.score, b.score);
        })}
      </>
    );
  } else {
    const lead = g.cpu[0],
      follow = g.hand.some((x) => suit(x) === suit(lead));
    view = (
      <>
        <p>Five tricks · Follow suit. Spades are trump.</p>
        <p>
          Rival leads {lead == null ? "—" : face(lead)} · {g.score} / {g.other}
        </p>
        <div class="actions">
          {g.hand.map((n, i) =>
            button(
              face(n),
              () => {
                g.hand.splice(i, 1);
                g.cpu.shift();
                if (
                  suit(n) === suit(lead) ? rank(n) > rank(lead) : suit(n) === 0
                )
                  g.score++;
                else g.other++;
                g.msg = face(n) + " vs " + face(lead);
                if (!g.hand.length) end(g.score, g.other);
              },
              follow && suit(n) !== suit(lead),
            ),
          )}
        </div>
      </>
    );
  }
  return (
    <section class="panel">
      <div class="line">
        <h3>{g.name}</h3>
        <button aria-label="Restart" onClick={() => start(g.name)}>
          <RotateCcw />
        </button>
      </div>
      {view}
      <p>{g.msg}</p>
      {g.reaction && <blockquote>{g.reaction}</blockquote>}
      <button disabled={!!c.busy} onClick={() => c.ai("banter")}>
        <Sparkles />
        Character reaction
      </button>
      {g.done && (
        <>
          <h2>{g.done}</h2>
          <button
            onClick={() =>
              c.stage("We finish a game of " + g.name + ". " + g.done + ".")
            }
          >
            <MessageCircle /> Share result
          </button>
        </>
      )}
      <button onClick={() => start(null)}>All games</button>
    </section>
  );
}
