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

  // "See what I've worked on" copies the menu's lists in below the sentence, newest case study first, and the link then
  // scrolls to them. Until then there is nothing below to scroll to. #work in the address brings them back.
  const setOut = () => {
    const work = document.querySelector("#work:empty");
    if (!work) return;
    work.append(...[...document.querySelectorAll("#menu > :is(p, ul)")].map((part) => part.cloneNode(true)));
    const stories = work.querySelector("ul");
    stories?.append(...[...stories.children].reverse());
  };
  if (location.hash === "#work") addEventListener("DOMContentLoaded", setOut);

  // Tap the name and a hand waves. style.css draws it.
  addEventListener("click", ({ target }) => {
    if (!(target instanceof Element)) return;
    if (target.closest(".see")) setOut();
    target.closest(".name")?.parentElement?.classList.toggle("hi");
  });
  addEventListener("animationend", ({ animationName }) => {
    if (animationName === "greet") document.querySelector(".hi")?.classList.remove("hi");
  });
}
