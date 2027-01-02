// @ts-check
// Runs before anything is drawn. Every picture is written in its finished state; "js" is what winds it back, ready to play.
{
  const { classList } = document.documentElement;
  classList.toggle("js", !matchMedia("(prefers-reduced-motion: reduce)").matches);
  // On the first case study of a visit the menu peeks, and the opening animation waits for it. menu.js drops "first"
  // when the peek is over; the timer is for when menu.js never loads, and starts once the tab is seen.
  // Not on the way from home, where it would spoil the quiet fade.
  classList.toggle("first", sessionStorage.getItem("peeked") === null && document.referrer !== `${location.origin}/`);
  sessionStorage.setItem("peeked", "yes");
  requestAnimationFrame(() => setTimeout(() => classList.remove("first"), 2500));
}
