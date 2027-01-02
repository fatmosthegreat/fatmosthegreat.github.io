// @ts-check
// The crate of records. A swipe, an arrow or a tap on a sleeve further back goes through them; a tap on the one in front pulls its record out.
// about-me.css places each sleeve by --at: 0 is in front, 1 the next behind it, and below 0 it has been flicked past.
import { all, find } from "./story.js";

const stack = find(".stack");
const sleeves = all(".sleeve", stack);
let front = 0;

/** @param {number} next */
const dig = (next) => {
  front = Math.max(0, Math.min(sleeves.length - 1, next));
  stack.classList.remove("playing");
  stack.style.setProperty("--between", String(2 * (sleeves.length - front) - 1)); // the record stands just behind the front sleeve
  for (const [i, sleeve] of sleeves.entries()) {
    sleeve.style.setProperty("--at", String(i - front));
    sleeve.style.zIndex = String(2 * (sleeves.length - i));
    sleeve.toggleAttribute("inert", i < front);
  }
};
dig(0);

let from = 0;
let swiped = false;
stack.addEventListener("pointerdown", ({ clientX }) => {
  from = clientX;
  swiped = false;
});
stack.addEventListener("pointermove", ({ clientX, buttons }) => {
  if (buttons === 0 || swiped || Math.abs(clientX - from) < 36) return;
  swiped = true;
  dig(front + (clientX < from ? 1 : -1));
});
for (const [i, sleeve] of sleeves.entries()) {
  sleeve.addEventListener("click", () => {
    if (swiped) swiped = false;
    else if (i === front) stack.classList.toggle("playing");
    else dig(i);
  });
}
all(".digging button").forEach((button, i) => button.addEventListener("click", () => dig(front + (i ? 1 : -1))));
