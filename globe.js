// @ts-check
// Draws the globe on the about page. It stands still, and turns while a mouse is over its tile.
import { find } from "./story.js";
import { land } from "./land.js";

const canvas = find(".globe");
const tile = find("#travel-tile");
const radian = Math.PI / 180;
const tilt = 14 * radian;
const home = { across: 103.8, up: 1.35 }; // Singapore

const dots = land.flatMap((row, i) => [...row].flatMap((dot, j) => (dot === "#" ? [{ across: (j / row.length) * 360 - 180, up: 80 - i * 3.4 }] : [])));

/** Where a place is on a globe one wide and seen from longitude `facing`: near is 1 in the middle and 0 at the edge.
 * @param {typeof home} place @param {number} facing */
const spot = ({ across, up }, facing) => {
  const turn = (across - facing) * radian;
  const [flat, high] = [Math.cos(up * radian), Math.sin(up * radian)];
  const ahead = flat * Math.cos(turn);
  return { x: flat * Math.sin(turn), y: ahead * Math.sin(tilt) - high * Math.cos(tilt), near: high * Math.sin(tilt) + ahead * Math.cos(tilt) };
};

/** @param {CanvasRenderingContext2D} pen @param {number} facing */
const draw = (pen, facing) => {
  const half = pen.canvas.width / 2;
  /** @param {typeof home} place @param {number} size */
  const mark = (place, size) => {
    const { x, y, near } = spot(place, facing);
    if (near < 0.04) return;
    pen.beginPath();
    pen.arc(half + x * half * 0.97, half + y * half * 0.97, size * half * (0.55 + 0.45 * near), 0, 7);
    pen.fill();
  };
  pen.clearRect(0, 0, 2 * half, 2 * half);
  pen.fillStyle = "#82C98C";
  for (const dot of dots) mark(dot, 0.042); // large enough to run together into land
  pen.fillStyle = "#1B1A18";
  mark(home, 0.05);
  pen.fillStyle = "#FFC020";
  mark(home, 0.036);
};

const pen = canvas instanceof HTMLCanvasElement ? canvas.getContext("2d") : null;
if (pen) {
  let facing = 85;
  let speed = 0;
  let over = false;
  const turn = () => {
    speed += ((over ? 0.7 : 0) - speed) * 0.06;
    facing -= speed;
    draw(pen, facing);
    if (over || speed > 0.01) requestAnimationFrame(turn);
    else speed = 0;
  };
  draw(pen, facing);
  tile.addEventListener("pointerenter", ({ pointerType }) => {
    if (pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    over = true;
    if (speed === 0) turn();
  });
  tile.addEventListener("pointerleave", () => (over = false));
}
