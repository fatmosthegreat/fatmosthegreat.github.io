// @ts-check
// Tap the line above the name and a horse race is run along it, by a different horse each time. race.css moves it.
import { horses } from "./horses.js";

/** @typedef {import("./horses.js").Horse} Horse */

const sign = document.querySelector(".sign");

// The horses run in a shuffled order. Once all have run they are shuffled again, never starting with the one that just ran.
/** @type {Horse[]} */
let order = [];
/** @type {Horse | undefined} */
let last;
const next = () => {
  if (order.length === 0) {
    order = horses.map((horse) => ({ horse, place: Math.random() })).sort((a, b) => a.place - b.place).map(({ horse }) => horse);
    if (order.at(-1) === last) order.reverse();
  }
  last = order.pop() ?? horses[0];
  return last;
};

// Every horse is the same two drawings, coloured in.
/** @param {"horse" | "jockey"} part @param {Horse} horse */
const paint = async (part, { number, colours, white }) => {
  const look = Object.entries({ ...colours, size: number > 9 ? "34px" : "42px" }).map(([name, value]) => `--${name}:${value}`);
  const drawing = await (await fetch(`/race/${part}.svg`)).text();
  const painted = drawing.replace("<svg", `<svg style="${[...look, ...white.map((name) => `--${name}:1`)].join(";")}"`).replace("NUMBER", String(number));
  return `url(${URL.createObjectURL(new Blob([painted], { type: "image/svg+xml" }))})`;
};

const race = async () => {
  if (!(sign instanceof HTMLElement) || sign.classList.contains("course")) return;
  sign.classList.add("course"); // at once, so a tap is always answered
  const horse = next();
  const [body, jockey] = await Promise.all([paint("horse", horse), paint("jockey", horse)]);
  sign.style.setProperty("--horse", body);
  sign.style.setProperty("--jockey", jockey);
  sign.classList.add("race");
};
const clear = () => sign?.classList.remove("course", "race");
document.querySelector(".line")?.addEventListener("click", () => void race().catch(clear)); // offline: the line goes back up
addEventListener("animationend", ({ animationName }) => animationName === "run" && clear());
