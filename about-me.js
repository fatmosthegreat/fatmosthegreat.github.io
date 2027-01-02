// @ts-check
// A window on the about page is a link to its article, which lies over the page while it is the :target. Here the article is told where its
// window is, so that it can grow out of it, and closing goes back a step, so that the phone's own back button does the same.
import { all } from "./story.js";

let opened = false;
for (const frame of all(".window")) {
  frame.addEventListener("click", () => {
    opened = true;
    const { top, left, right, bottom } = frame.getBoundingClientRect();
    const sides = [top, innerWidth - right, innerHeight - bottom, left].map((side) => `${Math.max(0, side)}px`);
    document.documentElement.style.setProperty("--tile", sides.join(" "));
  });
}
for (const close of all(".close")) {
  close.addEventListener("click", (event) => {
    if (!opened) return; // came straight here: follow the link
    event.preventDefault();
    opened = false;
    history.back();
  });
}
addEventListener("keydown", ({ key }) => {
  const close = document.querySelector(".more:target .close");
  if (key === "Escape" && close instanceof HTMLElement) close.click();
});

// The clocks show the time there now.
const tick = () => {
  for (const clock of all("time[data-zone]")) {
    clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: clock.dataset.zone });
  }
};
tick();
setInterval(tick, 5000);
