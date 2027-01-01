// @ts-check
import { clamp, find, moving, reached, wait } from "./story.js";

// The score counts up from 42, and grows from the size of the 42% beside it. One clock sets both, so they stay together.
const count = async () => {
  const score = find(".grown");
  /** @param {number} k */
  const grow = (k) => {
    score.textContent = `${Math.round(42 + 44 * k)}%`;
    score.style.setProperty("--k", String(k));
  };
  grow(0);
  await reached(find(".score-box"));
  await wait(250);
  const start = performance.now();
  /** @param {number} now */
  const tick = (now) => {
    const left = 1 - clamp((now - start) / 1500);
    grow(1 - left ** 3);
    if (left) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if (moving) void count();
