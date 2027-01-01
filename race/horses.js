// @ts-check
// Every horse the race can draw from. To add one, copy an entry and change it. Real names stay out of this public code.

/**
 * @typedef {"coat" | "far" | "shine" | "points" | "edge"} Coat far is the legs on the far side; points are the mane, tail and lower legs
 * @typedef {"silk" | "sleeves" | "cap" | "shade"} Silks shade is also the saddlecloth
 * @typedef {"near-hind" | "far-hind" | "near-fore" | "far-fore" | "blaze"} White near is the side facing us
 * @typedef {{ number: number, colours: Record<Coat | Silks, string>, white: White[] }} Horse
 */

/** @type {[Horse, ...Horse[]]} */
export const horses = [
  {
    number: 3,
    colours: {
      coat: "#8F3F22", far: "#682C18", shine: "#AD5632", points: "#2A2120", edge: "#6B534B",
      silk: "#8446AE", sleeves: "#8446AE", cap: "#8446AE", shade: "#5E2F80",
    },
    white: ["near-hind", "far-hind", "blaze"],
  },
];
