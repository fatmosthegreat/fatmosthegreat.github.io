// @ts-check
// Tap the line above the name and a horse race is run along it, by a horse picked at random. race.css moves it.
import { horses } from "./horses.js";

const sign = document.querySelector(".sign");
const line = document.querySelector(".line");

// Every horse is the same two drawings, coloured in.
/** @param {"horse" | "jockey"} part @param {import("./horses.js").Horse} horse */
const paint = async (part, { number, colours, white }) => {
  const look = Object.entries({ ...colours, size: number > 9 ? "34px" : "42px" }).map(([name, value]) => `--${name}:${value}`);
  const drawing = await (await fetch(`/race/${part}.svg`)).text();
  const painted = drawing.replace("<svg", `<svg style="${[...look, ...white.map((name) => `--${name}:1`)].join(";")}"`).replace("NUMBER", String(number));
  return `url(${URL.createObjectURL(new Blob([painted], { type: "image/svg+xml" }))})`;
};

const race = async () => {
  if (!(sign instanceof HTMLElement) || !(line instanceof HTMLButtonElement)) return;
  line.disabled = true; // until the horse is gone
  const horse = horses[Math.floor(Math.random() * horses.length)] ?? horses[0];
  const [body, jockey] = await Promise.all([paint("horse", horse), paint("jockey", horse)]);
  sign.style.setProperty("--horse", body);
  sign.style.setProperty("--jockey", jockey);
  sign.classList.add("race");
};
line?.addEventListener("click", () => void race());
addEventListener("animationend", ({ animationName }) => {
  if (animationName !== "run") return;
  sign?.classList.remove("race");
  line?.removeAttribute("disabled");
});
