// @ts-check
// Decides which state the menu is in. menu.css draws each one, and the peek on a first visit.

/** @typedef {{ kind: "closed" } | { kind: "parting", by: number } | { kind: "open" }} Menu */

// Case studies borrow the homepage's menu, so its links are written once.
if (!document.getElementById("menu")) {
  const home = new DOMParser().parseFromString(await (await fetch("/")).text(), "text/html");
  document.body.append(...home.querySelectorAll("#menu"));
}
document.querySelector(`#menu a[href="${location.pathname}"]`)?.setAttribute("aria-current", "page");

const root = document.documentElement;
const seeHow = document.querySelector(".see");
const text = document.querySelector(".intro, .col, .in");
/** @type {Menu} */
let menu = { kind: "closed" };
// Using the menu leaves the cursor in its reach, on this page or the next, so that counts only once it has been out.
let roamed = false;
let startX = 0;

/** @param {Menu} next */
const show = (next) => {
  menu = next;
  roamed &&= next.kind !== "open";
  root.dataset.menu = next.kind;
  if (next.kind === "parting") root.style.setProperty("--parted", `${next.by}px`);
  document.querySelector(".sheet")?.toggleAttribute("inert", next.kind === "open");
  seeHow?.setAttribute("aria-expanded", String(next.kind === "open"));
};
const close = () => show({ kind: "closed" });
close();

/** @param {Event} event @param {string} selector */
const hit = ({ target }, selector) => (target instanceof Element ? target.closest(selector) : null);

// How near the left edge the mouse must come. It stops short of the words, and further out beside an article.
const reach = () => {
  const margin = (innerWidth - (text?.clientWidth ?? 0)) / 2;
  return seeHow ? Math.min(innerWidth / 4, margin) : margin / 2;
};

/** @param {PointerEvent} event @returns {Menu} */
const under = (event) => {
  const near = reach() - event.clientX;
  roamed ||= near < 0;
  if (hit(event, ".see")) return { kind: "parting", by: reach() / 4 };
  // The bulge reaches the cursor before the cursor is all the way over. Touching it is enough.
  const by = hit(event, "#menu") ? reach() / 2 : Math.min(near, reach() / 2);
  return roamed && near > 0 ? { kind: "parting", by } : { kind: "closed" };
};

/** @param {PointerEvent} event */
const follow = (event) => {
  if (event.buttons || menu.kind === "open") return;
  show(under(event));
  // Fully parted for 90ms opens it. A cursor on its way out of the window is gone by then.
  setTimeout(() => menu.kind === "parting" && menu.by === reach() / 2 && show({ kind: "open" }), 90);
};

// The outer 24px belong to the phone's own "back" swipe.
/** @param {PointerEvent} event */
const swipe = ({ clientX }) => {
  const moved = clientX - startX;
  if (startX > 24 && Math.abs(moved) > 40) show({ kind: moved > 0 ? "open" : "closed" });
};

/** @param {PointerEvent} event */
const bloom = (event) => {
  const wash = document.createElement("span");
  wash.className = "tap";
  wash.style.translate = `${event.offsetX}px ${event.offsetY}px`;
  hit(event, ".ln")?.append(wash);
  setTimeout(() => wash.remove(), 560);
};

/** @param {Element | null} link Gives the menu a link's colour, or takes it back. menu.css decides when it shows. */
const flood = (link) => {
  const own = link && getComputedStyle(link);
  root.style.setProperty("--flood", own && (own.getPropertyValue("--fill") || own.getPropertyValue("--accent")));
};
// A finger has its own way in, below.
addEventListener("pointerover", (event) => event.pointerType === "touch" || flood(hit(event, "#menu .ln")));
addEventListener("focusin", (event) => flood(hit(event, "#menu .ln:focus-visible")));

// Under a finger the colour pours out from the link until it fills the menu, and only then does the link open.
const still = matchMedia("(prefers-reduced-motion: reduce)");
let touched = false;
/** @param {HTMLElement} link @param {MouseEvent} event */
const pour = (link, { clientX, clientY }) => {
  flood(link);
  root.style.setProperty("--pour-at", `${clientX}px ${clientY}px`);
  link.classList.add("poured");
  setTimeout(() => link.click(), 440); // "poured" lets this click through
};
addEventListener("click", (event) => {
  const link = hit(event, "#menu .ln:not(.poured, [aria-current])");
  if (!(touched && link instanceof HTMLElement) || still.matches) return;
  event.preventDefault();
  pour(link, event);
});
document.addEventListener("visibilitychange", () => {
  document.querySelector(".poured")?.classList.remove("poured"); // on leaving, so that coming back finds the menu as it was
  flood(null);
});

addEventListener("click", (event) => {
  const on = hit(event, ".see, #menu, [aria-current]");
  if (on?.id === "menu") return;
  if (on) event.preventDefault();
  show({ kind: on?.matches(".see") ? "open" : "closed" });
});
// iPhones may never send a click for a tap beside the menu, so a touch there closes it at once.
addEventListener(
  "touchstart",
  (event) => {
    if (menu.kind !== "open" || hit(event, "#menu")) return;
    event.preventDefault();
    close();
  },
  { passive: false },
);
addEventListener("keydown", ({ key }) => key === "Escape" && close());
addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") swipe(event);
  else if (event.movementX || event.movementY) follow(event); // Loading under a still cursor also counts as a "move".
});
root.addEventListener("mouseleave", () => menu.kind === "parting" && close());
addEventListener("pointerdown", (event) => {
  startX = event.clientX;
  touched = event.pointerType === "touch";
  root.classList.remove("first");
  bloom(event);
});
addEventListener("animationend", ({ animationName }) => animationName === "peek" && root.classList.remove("first"));
