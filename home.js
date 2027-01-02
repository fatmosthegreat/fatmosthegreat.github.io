// @ts-check
// Runs before anything is drawn.
{
  // These stories once lived at hash links here; send old links to their own pages.
  const moved = new Map([["#farming", "/farm"], ["#legacy", "/etl"]]).get(location.hash);
  if (moved !== undefined) location.replace(moved);

  // The arrival plays once in a tab, and again on a refresh. Anyone coming back from an article finds everything in place.
  const refreshed = performance.getEntriesByType("navigation").some((entry) => entry instanceof PerformanceNavigationTiming && entry.type === "reload");
  document.documentElement.classList.toggle("new", refreshed || sessionStorage.getItem("met") === null);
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
    if (connection?.saveData === true) return;
    for (const card of document.querySelectorAll(".card")) warm(card.getAttribute("href") ?? "/").catch(() => undefined); // offline: no harm done
  });

  // A finger on a phone moves between home and work by itself. A wheel or a trackpad gets one slide for each swipe: a trackpad sends
  // dozens of small scrolls and goes on coasting, and if those moved the page too, they would pull against the slide.
  let heading = 0;
  let quiet = 0;
  /** @param {number} way */
  const slide = (way) => {
    clearTimeout(quiet);
    quiet = setTimeout(() => (heading = 0), 160);
    if (way === heading) return;
    heading = way;
    document.querySelector(way > 0 ? "#work" : "#home")?.scrollIntoView();
  };
  // Not with the menu out, or zoomed in so far that a screen no longer fits and has to scroll.
  const fits = () => {
    const sheet = document.querySelector('[data-menu="closed"] .sheet');
    return sheet !== null && sheet.scrollHeight <= 2 * sheet.clientHeight + 2;
  };
  addEventListener("wheel", (event) => {
    const { deltaX, deltaY, ctrlKey } = event;
    if (ctrlKey || Math.abs(deltaX) > Math.abs(deltaY) || !fits()) return;
    event.preventDefault();
    if (Math.abs(deltaY) > 3) slide(Math.sign(deltaY));
  }, { passive: false });

  // Coming back from a story finds the cards again, even where the browser forgot the place.
  addEventListener("click", ({ target }) => {
    if (target instanceof Element && target.closest(".card, .scene")) history.replaceState(null, "", "#work");
  });
  addEventListener("DOMContentLoaded", () => {
    if (location.hash === "#work") document.querySelector("#work")?.scrollIntoView({ behavior: "instant" });
  });

  // Tap the name and a hand waves. style.css draws it.
  addEventListener("click", ({ target }) => {
    const sign = target instanceof Element ? target.closest(".name")?.parentElement : null;
    sign?.classList.toggle("hi");
    sign?.classList.add("met"); // the way to the about page drops down, and stays
  });
  addEventListener("animationend", ({ animationName }) => {
    if (animationName === "greet") document.querySelector(".hi")?.classList.remove("hi");
  });
}
