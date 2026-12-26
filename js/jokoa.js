// Home minigame: three mates, each a step harder. Tap a white piece, then a square.
// Legal moves and answers are fixed data, checked with a chess engine library, so the
// page needs no chess engine. "win" lists every move that mates (or, in the first half of
// a two-move puzzle, the only move that forces mate); "reply" is Black's forced answer.
(() => {
  const root = document.getElementById("jokoa");
  if (!root) return;
  const t = JSON.parse(root.querySelector("[data-testuak]").textContent);
  const board = root.querySelector(".taula"), what = root.querySelector(".joko-zer"), say = root.querySelector(".joko-esan");
  const hint = root.querySelector("[data-pista]"), next = root.querySelector("[data-hurrengoa]"), done = root.querySelector("[data-amaiera]");
  const NAME = { k: "king", q: "queen", r: "rook", n: "knight", p: "pawn" };

  const PUZZLES = [
    [{ fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1", win: "d1d8", moves: "g1h1 g1f1 d1d8 d1d7 d1d6 d1d5 d1d4 d1d3 d1d2 d1f1 d1e1 d1c1 d1b1 d1a1 h2h3 g2g3 f2f3 h2h4 g2g4 f2f4" }],
    [{ fen: "6rk/6pp/8/4N3/8/8/5PPP/6K1", win: "e5f7", moves: "e5f7 e5d7 e5g6 e5c6 e5g4 e5c4 e5f3 e5d3 g1h1 g1f1 h2h3 g2g3 f2f3 h2h4 g2g4 f2f4" }],
    [{ fen: "5r1k/6pp/7N/8/2Q5/8/5PPP/6K1", win: "c4g8", reply: "f8g8", moves: "h6g8 h6f7 h6f5 h6g4 c4g8 c4c8 c4f7 c4c7 c4e6 c4c6 c4a6 c4d5 c4c5 c4b5 c4h4 c4g4 c4f4 c4e4 c4d4 c4b4 c4a4 c4d3 c4c3 c4b3 c4e2 c4c2 c4a2 c4f1 c4c1 g1h1 g1f1 h2h3 g2g3 f2f3 h2h4 g2g4 f2f4" },
     { fen: "6rk/6pp/7N/8/8/8/5PPP/6K1", win: "h6f7", moves: "h6g8 h6f7 h6f5 h6g4 g1h1 g1f1 h2h3 g2g3 f2f3 h2h4 g2g4 f2f4" }],
  ];

  const cells = {};
  for (let r = 8; r > 0; r--) for (const f of "abcdefgh") {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.sq = f + r;
    b.dark = (f.charCodeAt(0) + r) % 2 === 0; // a1 (97 + 1) is dark
    cells[f + r] = b;
    board.append(b);
  }

  let n = 0, step = 0, pos = {}, sel = null, busy = false;
  const now = () => PUZZLES[n][step];
  const legal = (from) => now().moves.split(" ").filter((m) => m.startsWith(from)).map((m) => m.slice(2));

  const read = (fen) => {
    const p = {};
    fen.split("/").forEach((row, i) => {
      let f = 0;
      for (const ch of row) if (+ch) f += +ch; else p["abcdefgh"[f++] + (8 - i)] = ch;
    });
    return p;
  };
  const draw = () => {
    const can = sel ? legal(sel) : [];
    for (const [sq, b] of Object.entries(cells)) {
      const ch = pos[sq], white = ch && ch === ch.toUpperCase();
      b.className = [b.dark && "d", ch && (white ? "w" : "b"), sq === sel && "sel", can.includes(sq) && "can"].filter(Boolean).join(" ");
      b.innerHTML = ch ? `<svg class="piece" viewBox="0 0 112 228" aria-hidden="true"><use href="#p-${NAME[ch.toLowerCase()]}"/></svg>` : "";
      b.setAttribute("aria-label", sq + (ch ? `, ${t.pieces[ch.toLowerCase()]} ${white ? t.white : t.black}` : ""));
    }
  };
  const move = (m) => { pos[m.slice(2)] = pos[m.slice(0, 2)]; delete pos[m.slice(0, 2)]; sel = null; draw(); };

  const load = (i) => {
    n = i; step = 0; sel = null; busy = false;
    pos = read(now().fen);
    what.textContent = t.puzzles[n].what;
    say.textContent = t.start;
    hint.hidden = false; next.hidden = done.hidden = true;
    draw();
  };

  board.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || busy) return;
    const sq = b.dataset.sq, ch = pos[sq];
    if (sel && legal(sel).includes(sq)) {
      const m = sel + sq, before = { ...pos }, node = now();
      move(m);
      busy = true;
      if (m !== node.win) {
        say.textContent = t.wrong;
        setTimeout(() => { pos = before; busy = false; draw(); }, 900);
      } else if (node.reply) {
        say.textContent = t.half;
        setTimeout(() => { move(node.reply); step++; busy = false; }, 900);
      } else {
        const last = n === PUZZLES.length - 1;
        say.textContent = last ? t.end : t.puzzles[n].won;
        hint.hidden = true;
        (last ? done : next).hidden = false;
      }
      return;
    }
    sel = ch && ch === ch.toUpperCase() && sq !== sel ? sq : null;
    draw();
  });
  // Arrow keys walk the board
  board.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], sq = e.target.dataset.sq;
    if (!d || !sq) return;
    e.preventDefault();
    cells[String.fromCharCode(sq.charCodeAt(0) + d[0]) + (+sq[1] + d[1])]?.focus();
  });
  hint.addEventListener("click", () => {
    if (busy) return;
    say.textContent = t.puzzles[n].hints[step];
    sel = now().win.slice(0, 2);
    draw();
  });
  next.addEventListener("click", () => load(n + 1));

  load(0);
  root.hidden = false;
})();

// "Zertara zatoz?": each piece makes its move the first time it is seen
{
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { io.unobserve(e.target); setTimeout(() => e.target.classList.add("go"), 350); }
  }), { threshold: .6 });
  document.querySelectorAll(".aukera").forEach((el) => io.observe(el));
}
