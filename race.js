// @ts-check
// Tap the line above the name and a horse race is run along it. race.css draws it, and "race" stays on until the horse is gone.
const line = document.querySelector(".line");
line?.addEventListener("click", () => line.parentElement?.classList.add("race"));
addEventListener("animationend", ({ animationName }) => {
  if (animationName === "run") line?.parentElement?.classList.remove("race");
});
