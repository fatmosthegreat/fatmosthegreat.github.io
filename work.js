// @ts-check
// Shows the drawing that belongs to the card in view. Where all four fit, the arrows and the cursor choose it. work.css draws them.

const work = document.querySelector("#work");
const row = document.querySelector(".cards");
const cards = [...document.querySelectorAll(".card")];
const scenes = [...document.querySelectorAll(".scene")];
let seen = false;
let current = 0;

/** @param {number} next */
const show = (next) => {
  current = next;
  scenes.forEach((scene, i) => scene.classList.toggle("on", seen && i === current));
  cards.forEach((card, i) => card.classList.toggle("up", i === current));
};

row?.addEventListener("scroll", () => {
  const room = row.scrollWidth - row.clientWidth;
  if (room > 0) show(Math.round((row.scrollLeft / room) * (cards.length - 1)));
}, { passive: true });

/** @param {Event} event */
const point = ({ target }) => {
  const at = cards.findIndex((card) => target instanceof Node && card.contains(target));
  if (at >= 0) show(at);
};
row?.addEventListener("pointerover", point);
row?.addEventListener("focusin", point);

// The arrows beside the drawing, or on the keyboard, go round all four.
const steps = [...document.querySelectorAll(".step")];
/** @param {number} by */
const step = (by) => show((current + by + cards.length) % cards.length);
steps.forEach((button, i) => button.addEventListener("click", () => step(i ? 1 : -1)));
addEventListener("keydown", ({ key }) => {
  const by = { ArrowLeft: -1, ArrowRight: 1 }[key];
  if (by && seen && steps[0]?.checkVisibility()) step(by);
});

// Each starts from its beginning when the screen arrives. It holds still until the screen has settled, and again as it leaves:
// a drawing that moves during a swipe makes the browser snap back.
if (work) {
  new IntersectionObserver(([entry]) => {
    const ratio = entry?.intersectionRatio ?? 0;
    work.classList.toggle("passing", ratio < 0.99);
    if (seen === ratio > 0.5) return;
    seen = !seen;
    show(current);
  }, { threshold: [0, 0.5, 0.99] }).observe(work);
}
