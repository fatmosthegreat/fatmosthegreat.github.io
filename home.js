// @ts-check
// Runs before anything is drawn.
{
  // These stories once lived at hash links here; send old links to their own pages.
  const moved = new Map([["#farming", "/farm"], ["#legacy", "/etl"]]).get(location.hash);
  if (moved) location.replace(moved);

  // The arrival plays once in a tab, and again on a refresh. Anyone coming back from an article finds everything in place.
  const refreshed = performance.getEntriesByType("navigation").some((entry) => entry instanceof PerformanceNavigationTiming && entry.type === "reload");
  document.documentElement.classList.toggle("new", refreshed || !sessionStorage.getItem("met"));
  sessionStorage.setItem("met", "yes");

  // The menu's lists, copied in below the first screen with the newest case study first. style.css keeps them
  // unseen until the page is scrolled, then brings them in row by row.
  addEventListener("DOMContentLoaded", () => {
    const work = document.getElementById("work");
    work?.append(...[...document.querySelectorAll("#menu > :is(p, ul)")].map((part) => part.cloneNode(true)));
    const stories = work?.querySelector("ul");
    stories?.append(...[...stories.children].reverse());
    work?.querySelectorAll("p, li").forEach((row, place) => row instanceof HTMLElement && row.style.setProperty("--place", String(place)));
  });
  addEventListener("scroll", () => document.documentElement.classList.toggle("scrolled", scrollY > 16));

  // Tap the name and a hand waves. style.css draws it.
  addEventListener("click", ({ target }) => {
    if (target instanceof Element) target.closest(".name")?.parentElement?.classList.toggle("hi");
  });
  addEventListener("animationend", ({ animationName }) => {
    if (animationName === "greet") document.querySelector(".hi")?.classList.remove("hi");
  });
}
