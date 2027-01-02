// @ts-check
// What the case studies share. An element with data-at gets the class "on" once it is scrolled up to that height:
// 0 is the top of the screen, 1 the bottom. CSS does the rest.

export const moving = document.documentElement.classList.contains("js");

/** @typedef {HTMLElement | SVGElement} Drawn */

/** @param {string} selector @param {ParentNode} within */
export const all = (selector, within = document) =>
  [...within.querySelectorAll(selector)].filter((found) => found instanceof HTMLElement || found instanceof SVGElement);

/** @param {string} selector */
export const find = (selector) => {
  const found = document.querySelector(selector);
  if (!(found instanceof HTMLElement)) throw new Error(`Nothing matches ${selector}`);
  return found;
};

/** @param {number} ms @returns {Promise<void>} */
export const wait = (ms) => new Promise((done) => setTimeout(done, ms));

/** @param {number} n */
export const clamp = (n) => Math.max(0, Math.min(1, n));

/** @param {() => void} draw */
export const onScroll = (draw) => {
  addEventListener("scroll", draw, { passive: true });
  draw();
};

/** @param {Drawn} element @returns {Promise<void>} */
export const reached = (element) =>
  new Promise((done) => {
    const check = () => {
      const { top, height } = element.getBoundingClientRect();
      const left = document.documentElement.scrollHeight - innerHeight - scrollY;
      if (top + Math.min(height / 2, 160) > innerHeight * Number(element.dataset.at) && left > 4) return;
      removeEventListener("scroll", check);
      done();
    };
    onScroll(check);
  });

/** @param {Drawn} element */
export const play = async (element) => {
  await reached(element);
  element.classList.add("on");
};
all("[data-at]").forEach((element) => void play(element));

// Endless animations rest while they are off screen.
const resting = new IntersectionObserver((seen) => seen.forEach((e) => e.target.classList.toggle("away", !e.isIntersecting)));
all("[data-loop]").forEach((element) => resting.observe(element));
