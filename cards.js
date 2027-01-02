// @ts-check
// Phones swipe between home and the cards by themselves. Here a mouse wheel does it too: one turn is one step, from home (0) through the cards.
const cards = document.querySelector(".cards");
let turning = false;
let quiet = 0;

/** From one card to the next. @param {Element} row */
const pitch = (row) => (row.scrollWidth - row.clientWidth) / (row.children.length - 1);

/** @param {Element} row @param {number} by */
const step = (row, by) => {
  const at = scrollY < innerHeight / 2 ? 0 : 1 + Math.round(row.scrollLeft / pitch(row));
  const next = Math.max(0, Math.min(row.children.length, at + by));
  scrollTo({ top: next && document.documentElement.scrollHeight });
  row.scrollTo({ left: Math.max(0, next - 1) * pitch(row) });
};

// Not a zoom, not in the open menu, and not sideways: a trackpad already turns the cards.
/** @param {WheelEvent} event */
const ours = (event) => !event.ctrlKey && document.documentElement.dataset.menu !== "open" && Math.abs(event.deltaY) >= Math.abs(event.deltaX);

/** @param {WheelEvent} event */
const turn = (event) => {
  if (!cards || !ours(event)) return;
  event.preventDefault();
  clearTimeout(quiet);
  quiet = setTimeout(() => (turning = false), 140); // one swipe on a trackpad sends many of these
  if (!turning) step(cards, Math.sign(event.deltaY));
  turning = true;
};
addEventListener("wheel", turn, { passive: false });
