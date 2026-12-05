// Position shown on the board (FEN, piece placement only).
const FEN = "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R";

const GLYPHS = {
  K: "\u2654", Q: "\u2655", R: "\u2656", B: "\u2657", N: "\u2658", P: "\u2659",
  k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F",
};
const TEXT_STYLE = "\uFE0E"; // stop iOS from rendering pieces as emoji

function renderBoard(fen, el) {
  const rows = fen.split("/");
  rows.forEach((row, r) => {
    const rank = document.createElement("span");
    rank.className = "coord";
    rank.textContent = 8 - r;
    rank.setAttribute("aria-hidden", "true");
    el.appendChild(rank);

    let file = 0;
    for (const ch of row) {
      const empty = Number(ch);
      const count = empty || 1;
      for (let i = 0; i < count; i++) {
        const sq = document.createElement("span");
        sq.className = "sq " + ((r + file) % 2 === 0 ? "l" : "d");
        if (!empty) sq.textContent = GLYPHS[ch] + TEXT_STYLE;
        el.appendChild(sq);
        file++;
      }
    }
  });
}

renderBoard(FEN, document.getElementById("board"));
