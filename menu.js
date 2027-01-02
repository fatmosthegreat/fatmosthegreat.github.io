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
const opener = document.querySelector(".opener");
const text = document.querySelector(".lede, .col, .in");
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
  opener?.setAttribute("aria-expanded", String(next.kind === "open"));
};
const close = () => show({ kind: "closed" });
close();

/** @param {Event} event @param {string} selector */
const hit = ({ target }, selector) => (target instanceof Element ? target.closest(selector) : null);

// How near the left edge the mouse must come.
const reach = () => (innerWidth - (text?.clientWidth ?? 0)) / 4;

/** @param {PointerEvent} event @returns {Menu} */
const under = (event) => {
  if (hit(event, ".cards")) return { kind: "closed" };
  // The bulge reaches the cursor before the cursor is all the way over. Touching it is enough.
  const near = hit(event, "#menu") ? reach() / 2 : reach() - event.clientX;
  return near > 0 ? { kind: "parting", by: Math.min(near, reach() / 2) } : { kind: "closed" };
};

/** @param {PointerEvent} event */
const follow = (event) => {
  if (event.buttons || menu.kind === "open") return;
  roamed ||= event.clientX > reach();
  if (roamed) show(under(event));
  // Fully parted for 90ms opens it. A cursor on its way out of the window is gone by then.
  setTimeout(() => menu.kind === "parting" && menu.by === reach() / 2 && show({ kind: "open" }), 90);
};

// The outer 24px belong to the phone's own "back" swipe.
/** @param {PointerEvent} event */
const swipe = ({ clientX }) => {
  const moved = clientX - startX;
  if (startX > 24 && Math.abs(moved) > 40) show({ kind: moved > 0 ? "open" : "closed" });
};

// In light mode the menu takes the colour of the link under the cursor or keyboard. Not a finger: the page is already leaving.
/** @param {Element | null} link */
const flood = (link) => {
  const own = link && getComputedStyle(link);
  root.style.setProperty("--flood", own && (own.getPropertyValue("--fill") || own.getPropertyValue("--accent")));
};
addEventListener("pointerover", (event) => event.pointerType === "mouse" && flood(hit(event, "#menu .ln")));
addEventListener("focusin", (event) => flood(hit(event, "#menu .ln:focus-visible")));

// Under a finger on a tablet, the colour pours out from the link until it fills the menu, and only then does the link
// open. Phones are too slow for it, and in dark mode it would dazzle, so there the link opens at once.
const roomy = matchMedia("(min-width: 600px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
let touched = false;
const pours = () => touched && roomy.matches && root.dataset.theme === "light";
addEventListener("click", (event) => {
  const link = hit(event, "#menu .ln:not(.poured, [aria-current])");
  if (!pours() || !(link instanceof HTMLElement)) return;
  event.preventDefault();
  flood(link);
  root.style.setProperty("--pour-at", `${event.clientX}px ${event.clientY}px`);
  link.classList.add("poured");
  setTimeout(() => link.click(), 440); // "poured" lets this click through
});
// On leaving, so that coming back finds the menu as it was.
document.addEventListener("visibilitychange", () => {
  document.querySelector(".poured")?.classList.remove("poured");
  flood(null);
});

// A mouse on its way to the button may have opened the menu already. While the button is still sliding, a press means "open" all the same.
/** @param {Event} event */
const opens = (event) => hit(event, ".opener") !== null && (menu.kind !== "open" || (opener?.getAnimations().length ?? 0) > 0);

addEventListener("click", (event) => {
  if (opens(event)) {
    show({ kind: "open" });
    return;
  }
  if (hit(event, "[aria-current]")) event.preventDefault();
  else if (hit(event, "#menu") && !hit(event, '[href="/#work"]')) return; // from home that only moves down the page
  close();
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
  startX = hit(event, ".cards, .stack") ? 0 : event.clientX; // a swipe there turns the cards
  touched = event.pointerType === "touch";
  root.classList.remove("first");
});
addEventListener("animationend", ({ animationName }) => animationName === "peek" && root.classList.remove("first"));
