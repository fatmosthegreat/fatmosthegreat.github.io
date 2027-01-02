// @ts-check
// Tap the line above the name and a horse runs along it. race.css draws the race: data-race is "set" on the tap, "go" once the horse is painted.
import { horses } from "./horses.js";

/** @typedef {import("./horses.js").Horse} Horse */

const sign = document.querySelector(".sign");
const order = horses.toSorted(() => Math.random() - 0.5);
let races = 0;

/** @param {Horse["pattern"] | Horse["face"]} mark */
const trim = (mark) => (mark.kind === "plain" ? {} : { [mark.kind]: mark.colour });

// Every horse is the same two drawings. What sets one apart is handed to them as CSS variables.
/** @param {"horse" | "jockey"} part @param {Horse} horse */
const paint = async (part, { number, pattern, face, socks, ...colours }) => {
  const size = `${50 - 8 * String(number).length}px`; // smaller for two digits
  const look = { ...colours, ...trim(pattern), ...trim(face), ...Object.fromEntries(socks.map((sock) => [sock, "1"])), size };
  const style = Object.entries(look).map(([name, value]) => `--${name}:${value}`).join(";");
  const drawing = await (await fetch(`/race/${part}.svg?v=3`)).text();
  const painted = drawing.replace("<svg", `<svg style="${style}"`).replace("NUMBER", String(number));
  return `url(${URL.createObjectURL(new Blob([painted], { type: "image/svg+xml" }))})`;
};

const race = async () => {
  const horse = order[races % order.length];
  if (!horse || !(sign instanceof HTMLElement) || sign.dataset.race) return;
  races += 1;
  sign.dataset.race = "set";
  const [body, jockey] = await Promise.all([paint("horse", horse), paint("jockey", horse)]);
  sign.style.cssText = `--horse: ${body}; --jockey: ${jockey}`;
  sign.dataset.walk = horse.walk;
  sign.dataset.race = "go";
};
const end = () => sign?.removeAttribute("data-race");
document.querySelector(".line")?.addEventListener("click", () => void race().catch(end)); // offline, the line goes back up
addEventListener("animationend", ({ animationName }) => animationName === "run" && end());
