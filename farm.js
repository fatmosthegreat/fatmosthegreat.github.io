// @ts-check
import { all, find, moving, reached, wait } from "./story.js";

// The link up to the cloud. farm.html draws each state; this decides how long it lasts.
/** @typedef {"up" | "down" | "trying" | "back"} Link */
/** @type {Record<Link, { label: string, next: Link, after: number }>} */
const states = {
  up: { label: "Cut the link", next: "down", after: 0 },
  down: { label: "Link dropped", next: "trying", after: 700 },
  trying: { label: "Reconnecting…", next: "back", after: 1950 },
  back: { label: "Back online", next: "up", after: 3200 },
};
const [sys] = all(".sys"); // a drawing, so not an HTML element as find() would promise
if (!sys) throw new Error("The farm has no diagram");
const cut = find(".cut");

/** @param {Link} link */
const show = async (link) => {
  const { label, next, after } = states[link];
  sys.dataset.link = link;
  cut.textContent = label;
  cut.setAttribute("aria-disabled", String(link !== "up"));
  if (link === "up") return;
  await wait(after);
  await show(next);
};
const drop = () => void (sys.dataset.link === "up" && show("down"));

cut.addEventListener("click", () => {
  cut.classList.add("used");
  drop();
});

// An hourglass: the narrowed lines drain onto the next sentence. When the last one lands the hours have passed:
// the pile turns green, and the sentence and the phone light up.
const pour = async () => {
  const glass = find(".narrow");
  await Promise.all([reached(find(".later")), reached(glass).then(() => wait(1040))]);
  glass.classList.add("pouring");
  await wait(1880);
  glass.classList.add("full");
  find(".split").classList.add("lit");
};

// A field of strawberries, ripening outward from the middle.
const field = find(".field");
field.innerHTML = '<svg><use href="#berry"/></svg>'.repeat(60);
for (const berry of all("svg", field)) {
  const { left, width, top } = berry.getBoundingClientRect();
  const away = Math.hypot(left + width / 2 - innerWidth / 2, top - field.getBoundingClientRect().top);
  berry.style.setProperty("--d", `${away * 1.6}ms`);
}

// The strawberries come online.
const connect = async () => {
  const tile = find(".online .berry");
  tile.classList.remove("live");
  await reached(find(".say"));
  tile.classList.add("live");
};

// The diagram builds itself first; the link then drops as its sentence is reached.
const demonstrate = async () => {
  await Promise.all([reached(find(".relink")), reached(sys).then(() => wait(1900))]);
  drop();
};

if (moving) {
  void pour();
  void connect();
  void demonstrate();
}
