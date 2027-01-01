// @ts-check
// Every horse the race can draw from. To add one, copy an entry and change it. Real names stay out of this public code.

/**
 * @typedef {"coat" | "far" | "shine" | "points" | "edge"} Coat far is the legs on the far side; points are the mane, tail and lower legs
 * @typedef {"silk" | "sleeves" | "cap" | "shade"} Silks shade is also the saddlecloth
 * @typedef {"spots" | "tops"} Extras three spots on the body, and the tops of the boots
 * @typedef {"near-hind" | "far-hind" | "near-fore" | "far-fore" | "tall" | "blaze" | "star"} White near is the side facing us; tall makes the socks longer
 * @typedef {{ number: number, colours: Record<Coat | Silks, string> & Partial<Record<Extras, string>>, white: White[] }} Horse
 */

/** @type {[Horse, ...Horse[]]} */
export const horses = [
  {
    number: 3,
    colours: {
      coat: "#8F3F22", far: "#682C18", shine: "#AD5632", points: "#2A2120", edge: "#6B534B",
      silk: "#8446AE", sleeves: "#8446AE", cap: "#8446AE", shade: "#5E2F80",
    },
    white: ["near-hind", "far-hind", "tall", "blaze"],
  },
  {
    number: 8,
    colours: {
      coat: "#5E2F1F", far: "#3E1F15", shine: "#8C4E34", points: "#211A19", edge: "#6B534B",
      silk: "#F5CB2E", sleeves: "#F5CB2E", cap: "#F5CB2E", shade: "#96710F", spots: "#1D1D20", tops: "#F4F2EE",
    },
    white: ["near-hind", "far-hind", "star"],
  },
];
