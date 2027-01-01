// @ts-check
// Every horse the race can draw from. To add one, copy an entry and change it. Real names stay out of this public code.

/**
 * @typedef {"coat" | "far" | "shine" | "points" | "edge"} Coat far is the legs on the far side; points are the mane, tail and lower legs
 * @typedef {"silk" | "sleeves" | "cap" | "cloth"} Silks cloth is the saddlecloth
 * @typedef {"spots" | "sash" | "tops" | "star"} Extras three spots or a sash on the body, the tops of the boots, and a star on the forehead
 * @typedef {"near-hind" | "far-hind" | "near-fore" | "far-fore" | "tall" | "blaze"} White near is the side facing us; tall makes the socks longer
 * @typedef {{ number: number, colours: Record<Coat | Silks, string> & Partial<Record<Extras, string>>, white: White[] }} Horse
 */

/** @type {[Horse, ...Horse[]]} */
export const horses = [
  {
    number: 3,
    colours: {
      coat: "#8F3F22", far: "#682C18", shine: "#AD5632", points: "#2A2120", edge: "#6B534B",
      silk: "#8446AE", sleeves: "#8446AE", cap: "#8446AE", cloth: "#5E2F80",
    },
    white: ["near-hind", "far-hind", "tall", "blaze"],
  },
  {
    number: 8,
    colours: {
      coat: "#5E2F1F", far: "#3E1F15", shine: "#8C4E34", points: "#211A19", edge: "#6B534B",
      silk: "#F5CB2E", sleeves: "#F5CB2E", cap: "#F5CB2E", cloth: "#96710F", spots: "#1D1D20", tops: "#F4F2EE", star: "#CFC2B8",
    },
    white: ["near-hind", "far-hind"],
  },
  {
    number: 6,
    colours: {
      coat: "#7A3E22", far: "#542917", shine: "#A4613A", points: "#2A2120", edge: "#6B534B",
      silk: "#1FA55B", sleeves: "#F4F2EE", cap: "#F48BB6", cloth: "#136B3B", sash: "#F48BB6", tops: "#F4F2EE", star: "#FFFFFF",
    },
    white: ["near-hind", "far-hind", "near-fore", "far-fore"],
  },
  {
    number: 5,
    colours: {
      coat: "#7F3B1E", far: "#572714", shine: "#AB5F36", points: "#2A2120", edge: "#6B534B",
      silk: "#2456D6", sleeves: "#2456D6", cap: "#2456D6", cloth: "#173A94", tops: "#F4F2EE", star: "#F4F0EA",
    },
    white: ["near-hind", "far-hind"],
  },
];
