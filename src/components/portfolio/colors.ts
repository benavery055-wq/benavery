export const BG = {
  sun: "bg-sun",
  berry: "bg-berry",
  mint: "bg-mint",
  sky: "bg-sky",
  grape: "bg-grape",
} as const;
export type Swatch = keyof typeof BG;
