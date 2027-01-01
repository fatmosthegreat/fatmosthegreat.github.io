// @ts-check
// Dark or light: the visitor's system decides, until they pick the other one. menu.css holds the colours.
// Runs before anything is drawn, so the wrong one never flashes first.
{
  const system = matchMedia("(prefers-color-scheme: light)");
  const bar = document.querySelector('meta[name="theme-color"][content="#111213"]');

  const systemTheme = () => (system.matches ? "light" : "dark");
  const theme = () => localStorage.getItem("theme") ?? systemTheme();

  const paint = () => {
    document.documentElement.dataset.theme = theme();
    bar?.setAttribute("content", theme() === "light" ? "#F6F3EC" : "#111213");
  };
  paint();
  system.addEventListener("change", paint);
  addEventListener("pageshow", paint); // Going back shows the page as it was left, perhaps in the other theme.

  // Only a choice that differs from the system is kept. Switching back means following the system again.
  const toggle = () => {
    const other = theme() === "light" ? "dark" : "light";
    if (other === systemTheme()) localStorage.removeItem("theme");
    else localStorage.setItem("theme", other);
    paint();
  };

  addEventListener("click", ({ target }) => {
    if (!(target instanceof Element && target.closest("#theme"))) return;
    if ("startViewTransition" in document) document.startViewTransition(toggle);
    else toggle();
  });
}
