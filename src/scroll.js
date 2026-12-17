// Scroll map for the pinned journey: 7 units = intro (0..INTRO_END) + 6 letters.
export const UNITS = 7;
export const INTRO_END = 0.85;
export const SEG = (UNITS - INTRO_END) / 6;

export const letterAt = (u) => (u < INTRO_END ? -1 : Math.min(5, Math.floor((u - INTRO_END) / SEG)));
