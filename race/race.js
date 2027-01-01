// @ts-check
// Tap the line above the name and a horse race is run along it, by a horse picked at random. race.css draws it.

// Each has a folder of drawings in horses/. drawing/horses.py says how to add one.
const horses = ["horse0"];
const sign = document.querySelector(".sign");

const race = () => {
  const horse = horses[Math.floor(Math.random() * horses.length)];
  if (!horse || !(sign instanceof HTMLElement) || sign.classList.contains("race")) return;
  for (const part of ["horse", "jockey"]) sign.style.setProperty(`--${part}`, `url(/race/horses/${horse}/${part}.svg)`);
  sign.classList.add("race");
};
document.querySelector(".line")?.addEventListener("click", race);
addEventListener("animationend", ({ animationName }) => animationName === "run" && sign?.classList.remove("race"));
