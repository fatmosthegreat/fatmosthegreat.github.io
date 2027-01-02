// @ts-check
// Shows the drawing that belongs to the card in view. On a tablet or a desktop a press on a card brings up its drawing, and the
// arrow on the card or the drawing itself opens the story. On a phone the whole card opens it too. work.css draws them.

const work = document.querySelector("#work");
const row = document.querySelector(".cards");
const cards = [...document.querySelectorAll(".card")].filter((card) => card instanceof HTMLElement);
const scenes = [...document.querySelectorAll(".scene")];
let seen = false;
let current = 0;

// A drawing that leaves stays "live" until it has faded. Without that class work.css takes its animations away, so that when it comes
// back they start again from the beginning, in every browser.
/** @param {Element} scene @param {boolean} on */
const light = (scene, on) => {
  if (scene.classList.contains("on") === on) return;
  scene.classList.toggle("on", on);
  if (on) scene.classList.add("live");
  else setTimeout(() => scene.classList.toggle("live", scene.classList.contains("on")), 400);
};

/** @param {number} next */
const show = (next) => {
  current = next;
  scenes.forEach((scene, i) => light(scene, seen && i === current));
  cards.forEach((card, i) => card.classList.toggle("up", i === current));
};

// A swipe along the row changes the drawing as it goes. When the row slides to a card that was pressed, the drawings it passes stay away.
// Something may cut the slide short, such as the browser's own scroll to a card reached with Tab. If so, it slides again from there.
let sliding = 0;
/** @param {number} i */
const middle = (i) => row ? ((row.scrollWidth - row.clientWidth) * i) / (cards.length - 1) : 0;
const slide = () => {
  clearTimeout(sliding);
  sliding = setTimeout(() => {
    sliding = 0;
    if (row && Math.abs(row.scrollLeft - middle(current)) > 2) pick(current);
  }, 150);
};
const takeOver = () => {
  clearTimeout(sliding);
  sliding = 0;
};
row?.addEventListener("pointerdown", takeOver);
row?.addEventListener("wheel", (event) => {
  if (event instanceof WheelEvent && Math.abs(event.deltaX) > Math.abs(event.deltaY)) takeOver();
}, { passive: true });
row?.addEventListener("scroll", () => {
  if (sliding !== 0) {
    slide();
    return;
  }
  const room = row.scrollWidth - row.clientWidth;
  if (room > 0) show(Math.round((row.scrollLeft / room) * (cards.length - 1)));
}, { passive: true });

/** @param {number} i */
const pick = (i) => {
  show(i);
  slide();
  row?.scrollTo({ left: middle(i), behavior: "smooth" });
};
const roomy = matchMedia("(min-width: 600px) and (min-height: 600px)"); // as in work.css
for (const [i, card] of cards.entries()) {
  card.addEventListener("focusin", () => {
    if (card.matches(":focus-visible")) pick(i);
  });
  card.addEventListener("click", (event) => {
    const fromKeyboard = event.detail === 0;
    if (!roomy.matches || fromKeyboard || (event.target instanceof Element && event.target.closest("i"))) return;
    event.preventDefault();
    pick(i);
  });
}

// The arrows beside the drawing, or on the keyboard, go round them all.
const steps = [...document.querySelectorAll(".step")];
/** @param {number} by */
const step = (by) => pick((current + by + cards.length) % cards.length);
steps.forEach((button, i) => button.addEventListener("click", () => step(i ? 1 : -1)));
addEventListener("keydown", (event) => {
  const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (by === undefined || !seen || steps[0]?.checkVisibility() !== true) return;
  event.preventDefault(); // or the browser scrolls the row as well
  step(by);
});

// Each starts from its beginning when the screen arrives. It holds still until the screen has settled, and again as it leaves:
// a drawing that moves during a swipe makes the browser snap back. After a quick swipe there and back the browser reports several
// moments together, and only the last is still true.
if (work) {
  let ratio = 0;
  let settling = 0;
  const settle = () => {
    work.classList.add("passing");
    clearTimeout(settling);
    settling = setTimeout(() => work.classList.toggle("passing", ratio < 0.95), 150);
  };
  document.querySelector(".sheet")?.addEventListener("scroll", settle, { passive: true });
  new IntersectionObserver((moments) => {
    ratio = moments.at(-1)?.intersectionRatio ?? 0;
    settle();
    if (seen === ratio > 0.5) return;
    seen = !seen;
    show(current);
  }, { threshold: [0, 0.5, 0.95] }).observe(work);
}
