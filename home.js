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
}
