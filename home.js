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

  // Wraps each word in a span, so that it can come into focus by itself. The links in the sentence stay whole.
  const splitWords = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) if (walker.currentNode instanceof Text) texts.push(walker.currentNode);
    for (const text of texts.filter(({ parentElement }) => parentElement?.matches(".spec, .spec a, .lede span"))) {
      text.replaceWith(...text.data.split(/(\s+)/).map((part) => {
        if (!part.trim()) return part;
        const word = document.createElement("span");
        word.className = "word";
        word.textContent = part;
        return word;
      }));
    }
  };
  /** @param {Element} element */
  const middle = (element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x: x + width / 2, y: y + height / 2 };
  };
  const layBlurredCopy = () => {
    const page = document.querySelector("main");
    const copy = page?.cloneNode(true);
    if (!(copy instanceof HTMLElement)) return;
    copy.removeAttribute("id");
    copy.className = "blurred";
    copy.inert = true; // for the eye only
    page?.after(copy);
  };
  addEventListener("DOMContentLoaded", () => {
    const link = document.querySelector(".see");
    if (!link || !document.documentElement.classList.contains("new")) return;
    splitWords();
    const from = middle(link);
    const words = [...document.querySelectorAll(".word, .lede .ln, .sign")].filter((word) => word instanceof HTMLElement);
    const distances = words.map((word) => Math.hypot(middle(word).x - from.x, middle(word).y - from.y));
    const furthest = Math.max(...distances);
    words.forEach((word, i) => word.style.setProperty("--wait", `${Math.round((700 * (distances[i] ?? 0)) / furthest)}ms`));
    layBlurredCopy();
    document.documentElement.classList.replace("new", "focus");
  });

  // Tap the name and a hand waves. style.css draws it.
  addEventListener("click", ({ target }) => {
    if (target instanceof Element) target.closest(".name")?.parentElement?.classList.toggle("hi");
  });
  addEventListener("animationend", ({ animationName }) => {
    if (animationName === "blurred") document.querySelector(".blurred")?.remove();
    if (animationName === "greet") document.querySelector(".hi")?.classList.remove("hi");
  });
}
