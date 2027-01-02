// @ts-check
// Shows the drawing that belongs to the card in view, or the card under the cursor where all four fit. work.css draws them.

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
