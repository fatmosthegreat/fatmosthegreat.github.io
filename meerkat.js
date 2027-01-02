// @ts-check
import { all, clamp, find, moving, onScroll, play } from "./story.js";

// Play the video in place. Without JavaScript, or opened in a new tab, it is a normal link.
const film = find("a.screen");
film.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  film.replaceWith(/** @type {HTMLTemplateElement} */ (find("template")).content);
  find("iframe").focus();
});

// Headings rise word by word, and the lessons light up in a quick sweep, so each word becomes an element.
/** @param {Node} node @returns {Node[]} */
const split = (node) => {
  if (node instanceof Element) node.replaceChildren(...[...node.childNodes].flatMap(split));
  if (!(node instanceof Text)) return [node];
  return node.data.split(/(\s+)/).filter(Boolean).map((bit) => {
    if (!bit.trim()) return new Text(bit);
    const word = document.createElement("span");
    word.className = "w";
    word.textContent = bit;
    return word;
  });
};

// The classes are added here, not in the page, so that without JavaScript the text is simply there.
/** @param {string} selector @param {"rise" | "light" | "ease"} arrival @param {number} at */
const arrive = (selector, arrival, at) =>
  all(selector).forEach((text) => {
    text.classList.add(arrival);
    text.dataset.at = String(at);
    void play(text);
  });

// How far the middle of an element has travelled between two heights on the screen, both ways.
/** @param {HTMLElement} element @param {number} from @param {number} to */
const travelled = (element, from, to) => {
  const { top, height } = element.getBoundingClientRect();
  return clamp((from - (top + height / 2) / innerHeight) / (from - to));
};

// Your own scrolling crosses out the ideas, and counts the replies.
const hits = all(".dots .hit");
const scrub = () => {
  all(".ideas li").forEach((idea) => idea.style.setProperty("--p", String(travelled(idea, 0.78, 0.52))));
  const count = Math.round(travelled(find(".dots"), 0.8, 0.45) * hits.length);
  hits.forEach((dot, k) => dot.classList.toggle("lit", k < count));
  find(".count").textContent = String(count);
};

// The recordings play by themselves while on screen. If the phone won't have it, as in Low Power Mode, the play button returns.
const roll = new IntersectionObserver((seen) => seen.forEach(({ target, isIntersecting }) => {
  const clip = /** @type {HTMLVideoElement} */ (target);
  clip.controls = false;
  if (isIntersecting) clip.play().catch(() => { clip.controls = clip.paused; });
  else clip.pause();
}), { threshold: 0.35 });

if (moving) {
  all(".clip video").forEach((clip) => roll.observe(clip));
  const worded = all("h1, h2, .loud, .big");
  worded.forEach((text) => {
    split(text);
    text.querySelectorAll(".w").forEach((word, w) => /** @type {HTMLElement} */ (word).style.setProperty("--w", String(w)));
  });
  arrive("h1, h2, .loud, .quote, .noon .big", "rise", 0.86);
  arrive(".learnt .big", "light", 0.88);
  arrive(".copy p, .key, .lead, .film .note", "ease", 0.9);
  onScroll(scrub);
}
