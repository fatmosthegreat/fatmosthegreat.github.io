// @ts-check
// Draws the globe on the about page. It stands still, and turns while a mouse is over it.
import { find } from "./story.js";
import { land } from "./land.js";

/** @typedef {{ x: number, y: number, near: number }} Spot */

const canvas = find(".globe canvas");
const tile = find("#travel-tile");
const radian = Math.PI / 180;
const tilt = 16 * radian;
/** Longitude, latitude. @type {[number, number][]} */
const places = [[103.8, 1.35]]; // Singapore

/** Where a place is on a globe of radius 1, seen from longitude `facing`. It is on our side when near is above 0.
 * @param {number} across @param {number} up @param {number} facing @returns {Spot} */
const spot = (across, up, facing) => {
  const turn = (across - facing) * radian;
  const [flat, high] = [Math.cos(up * radian), Math.sin(up * radian)];
  const ahead = flat * Math.cos(turn);
  return { x: flat * Math.sin(turn), y: ahead * Math.sin(tilt) - high * Math.cos(tilt), near: high * Math.sin(tilt) + ahead * Math.cos(tilt) };
};

/** The outline of a piece of land. What has gone round the back stays at the rim. @param {number[]} piece @param {number} facing */
const outline = (piece, facing) => {
  const spots = piece.flatMap((across, i) => (i % 2 ? [] : [spot(across, piece[i + 1] ?? 0, facing)]));
  if (spots.every(({ near }) => near < 0)) return [];
  return spots.map(({ x, y, near }) => (near < 0 ? { x: x / Math.hypot(x, y), y: y / Math.hypot(x, y) } : { x, y }));
};

/** @param {CanvasRenderingContext2D} pen @param {number} facing */
const draw = (pen, facing) => {
  const half = pen.canvas.width / 2;
  pen.setTransform(half, 0, 0, half, half, half);
  pen.clearRect(-1, -1, 2, 2);
  pen.beginPath();
  for (const piece of land) {
    const [first, ...rest] = outline(piece, facing);
    if (first) pen.moveTo(first.x, first.y);
    for (const { x, y } of rest) pen.lineTo(x, y);
  }
  pen.fillStyle = "#82C98C";
  pen.fill();
  for (const [across, up] of places) pin(pen, spot(across, up, facing));
};

/** @param {CanvasRenderingContext2D} pen @param {Spot} at */
const pin = (pen, { x, y, near }) => {
  if (near < 0) return;
  pen.beginPath();
  pen.arc(x, y, 0.035, 0, 7);
  pen.fillStyle = "#FFCB5C";
  pen.fill();
  pen.lineWidth = 0.016;
  pen.strokeStyle = "#1B1A18";
  pen.stroke();
};

const pen = canvas instanceof HTMLCanvasElement ? canvas.getContext("2d") : null;
if (pen) {
  let facing = 80;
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
