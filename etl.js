// @ts-check
import { all, clamp, find, moving, onScroll, reached, wait } from "./story.js";

// The wall of notes. Real topics, over and over, like the same page read again, in rows long enough for any window.
const terms = ["regions", "compartments", "subnets", "fault domains", "object storage", "route tables", "availability domains", "IAM policies", "block volumes", "security lists", "tenancy", "compute shapes", "load balancers", "internet gateways", "virtual cloud networks"];
const wall = find(".wall");
const words = Math.ceil((Math.max(screen.width, screen.height) * 1.7 + 400) / 125);
const rows = Array.from(Array(6).keys(), (r) => {
  const row = document.createElement("div");
  row.className = "row";
  row.ariaHidden = "true";
  row.append(...Array.from(Array(words).keys(), (w) => {
    const word = document.createElement("i");
    word.textContent = terms[(w * 4 + r * 7) % terms.length] ?? "";
    return word;
  }));
  return row;
});
const line = find(".wall .loud"); // half the words above it, half below
line.before(...rows.slice(0, 3));
line.after(...rows.slice(3));

// Scrolling weaves the rows from side to side, and the words light up in an even, unpatterned spread.
const weave = () => {
  const box = wall.getBoundingClientRect();
  const known = clamp(0.95 - box.top / innerHeight) ** 1.7;
  const placed = rows.map((row) => ({ row, y: (box.top + row.offsetTop - wall.offsetTop) / innerHeight }));
  placed.forEach(({ row, y }, r) => {
    const x = (-1) ** (r + 1) * (y - 0.5) * innerWidth * 0.42 + Math.sin(y * 7) * 34;
    row.style.translate = `${x}px ${Math.sin(y * 9) * 5}px`;
    [...row.children].forEach((word, w) => word.classList.toggle("lit", (w * 0.618 + r * 0.3819) % 1 < known));
  });
};

// Characters flip like an old airport board until they land on the tidy date.
/** @param {import("./story.js").Drawn} chip @param {string} date */
const flip = async (chip, date) => {
  for (let n = 0; n < 12; n++) {
    chip.textContent = [...date].map((mark, i) => (n > 2 + i * 0.7 ? mark : "0123456789-/."[(n * 5 + i * 3) % 13])).join("");
    await wait(28);
  }
};

// Each date goes through the gate, is tidied there, and lands on the stack.
/** @param {import("./story.js").Drawn} chip @param {string} date */
const pass = async (chip, date) => {
  chip.classList.add("gate");
  await wait(140);
  void flip(chip, date);
  await wait(350);
  chip.classList.add("landed");
};

// Both seats on the call hold the same drawing. The new teammate's fills in with the scrolling, and stays filled.
const theirs = find(".theirs");
theirs.innerHTML = find(".mine").innerHTML;
const pieces = all(".theirs .pc");
const explain = () => {
  const told = (innerHeight * 0.78 - theirs.getBoundingClientRect().top) / (innerHeight * 0.42);
  pieces.slice(0, Math.max(0, told * pieces.length)).forEach((piece) => piece.classList.add("in"));
};

const load = async () => {
  const chips = all(".elt .chip").map((chip) => ({ chip, date: chip.textContent }));
  chips.forEach(({ chip }) => (chip.textContent = chip.dataset.raw ?? ""));
  await reached(find(".elt"));
  await wait(1150);
  for (const { chip, date } of chips) {
    void pass(chip, date);
    await wait(290);
  }
};

// The question types itself out.
const ask = async () => {
  const box = find(".again .caret");
  const question = box.textContent;
  box.textContent = "";
  await reached(find(".again"));
  for (const letter of question) {
    box.textContent += letter;
    await wait(48);
  }
};

if (moving) {
  onScroll(weave);
  onScroll(explain);
  void load();
  void ask();
}
