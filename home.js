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

  // A refresh always lands on home, even from the work screen.
  if (refreshed) {
    history.scrollRestoration = "manual";
    history.replaceState(null, "", location.pathname);
  }

  // Once home has settled, fetch the stories with their styles and scripts, so that they are on hand when tapped. Pictures wait.
  /** @param {string} url */
  const warm = async (url) => {
    const story = await (await fetch(url)).text();
    await Promise.all([...story.matchAll(/"([\w./]+\.(?:css|js)\?v=\d+)"/g)].map(([, file]) => fetch(`/${file ?? ""}`)));
  };
  const { connection } = /** @type {Navigator & { connection?: { saveData: boolean } }} */ (navigator);
  addEventListener("load", () => {
    if (connection?.saveData) return;
    for (const card of document.querySelectorAll(".card")) warm(card.getAttribute("href") ?? "/").catch(() => undefined); // offline: no harm done
  });

  // A phone swipes between home and work by itself. One turn of a mouse wheel is too short for that, so this finishes it.
  addEventListener("wheel", ({ deltaX, deltaY, ctrlKey }) => {
    if (ctrlKey || Math.abs(deltaX) > Math.abs(deltaY)) return;
    document.querySelector(`[data-menu="closed"] ${deltaY > 0 ? "#work" : "#home"}`)?.scrollIntoView();
  }, { passive: true });

  // Coming back from a story finds the cards again, even where the browser forgot the place.
  addEventListener("click", ({ target }) => {
    if (target instanceof Element && target.closest(".card")) history.replaceState(null, "", "#work");
  });
  addEventListener("DOMContentLoaded", () => {
    if (location.hash === "#work") document.querySelector("#work")?.scrollIntoView({ behavior: "instant" });
  });

  // Tap the name and a hand waves. style.css draws it.
  addEventListener("click", ({ target }) => {
    if (target instanceof Element) target.closest(".name")?.parentElement?.classList.toggle("hi");
  });
  addEventListener("animationend", ({ animationName }) => {
    if (animationName === "greet") document.querySelector(".hi")?.classList.remove("hi");
  });
}
