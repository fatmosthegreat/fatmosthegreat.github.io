// @ts-check
// The horses that race. To add one, copy a line and change it: its name, a race it won, the number it wore that day, a coat and a silk are enough to start with.
// Shades left out are worked out from those.
// A new pattern or pose means redrawing: change draw.py and run `python3 race/draw.py`.

/**
 * @typedef {`#${string}`} Colour
 * @typedef {{ kind: "plain" } | { kind: "spots", colour: Colour } | { kind: "sash", colour: Colour } | { kind: "belt", colour: Colour }} Pattern on the silks
 * @typedef {{ kind: "plain" } | { kind: "star", colour: Colour } | { kind: "blaze", colour: Colour }} Face
 * @typedef {"even" | "stringhalt"} Walk how it walks in: stringhalt snaps the far hind up under the belly. Every horse gallops alike
 * @typedef {"near-hind" | "far-hind" | "near-fore" | "far-fore" | "tall"} Sock near is the side facing us
 * @typedef {"far" | "shine" | "points" | "sleeves" | "cap" | "cloth" | "tops"} Shade far is the far legs, points the mane and tail, cloth under the saddle, tops of the boots
 * @typedef {{ name: string, won: string, number: number, coat: Colour, silk: Colour, pattern: Pattern, face: Face, socks: Sock[], walk: Walk } & Partial<Record<Shade, Colour>>} Horse
 */

/** @type {Horse[]} */
export const horses = [
  { name: "Minnie Hauk", won: "Yorkshire Oaks, 2025", number: 3, coat: "#8F3F22", far: "#682C18", shine: "#AD5632", silk: "#8446AE", cloth: "#5E2F80", pattern: { kind: "plain" }, face: { kind: "blaze", colour: "#F4F0EA" }, socks: ["near-hind", "far-hind", "tall"], walk: "even" },
  { name: "Bow Echo", won: "Sussex Stakes, 2026", number: 8, coat: "#5E2F1F", far: "#3E1F15", shine: "#8C4E34", points: "#211A19", silk: "#F5CB2E", cloth: "#96710F", tops: "#F4F2EE", pattern: { kind: "spots", colour: "#1D1D20" }, face: { kind: "star", colour: "#CFC2B8" }, socks: ["near-hind", "far-hind"], walk: "even" },
  { name: "Kalpana", won: "King George, 2026", number: 6, coat: "#7A3E22", far: "#542917", shine: "#A4613A", silk: "#1FA55B", sleeves: "#F4F2EE", cap: "#F48BB6", cloth: "#136B3B", tops: "#F4F2EE", pattern: { kind: "sash", colour: "#F48BB6" }, face: { kind: "star", colour: "#FFFFFF" }, socks: ["near-hind", "far-hind", "near-fore", "far-fore"], walk: "even" },
  { name: "Ombudsman", won: "Champion Stakes, 2026", number: 5, coat: "#7F3B1E", far: "#572714", shine: "#AB5F36", silk: "#2456D6", cloth: "#173A94", tops: "#F4F2EE", pattern: { kind: "plain" }, face: { kind: "star", colour: "#F4F0EA" }, socks: ["near-hind", "far-hind"], walk: "even" },
  { name: "Goliath", won: "King George, 2024", number: 3, coat: "#8A3A1E", far: "#5C2413", shine: "#B8633A", points: "#251C1A", silk: "#F7D722", sleeves: "#1F4FBF", cap: "#F7D722", cloth: "#1B2342", pattern: { kind: "belt", colour: "#1F4FBF" }, face: { kind: "plain" }, socks: ["near-hind"], walk: "stringhalt" },
];
