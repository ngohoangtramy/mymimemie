export type Theme = {
  kind: "paper" | "solid" | "gradient" | "speckle" | "image" | "stars";
  bg: string;
  bg2?: string;
  ink: string;
  inset?: number;
  shadow?: boolean;
  img?: string;
};
export type Pantone = { id: string; code: string; name: string; hex: string };
export const PANTONE: Pantone[] = [
  { id: "red", code: "4975 C", name: "Red Inferno", hex: "#4e0000" },
  { id: "yellow", code: "11-0616 TCX", name: "Pastel Yellow", hex: "#f2e7bc" },
  { id: "reseda", code: "16-6414 TCX", name: "Reseda", hex: "#a8ad96" },
  { id: "olive", code: "19-0323 TCX", name: "Olive", hex: "#50543b" },
  { id: "powder", code: "550 C", name: "Powder Blue", hex: "#96b2c6" },
  { id: "navy", code: "2965 C", name: "Solid Coated", hex: "#01273e" },
  { id: "cocoa", code: "19-1119 TCX", name: "Cocoa", hex: "#594439" },
  { id: "coconut", code: "11-0608 TPG", name: "Coconut Milk", hex: "#efede4" },
];
export const STAR_COUNT = 23;
export const BLISS: Theme = { kind: "image", bg: "#4f9bea", img: "/frames/bliss.jpg", ink: "#ffffff", shadow: true, inset: 60 };
export const STARS: Theme = { kind: "stars", bg: "#ffffff", ink: "#3a3631", inset: 50 };
export const PAPER: Theme = { kind: "paper", bg: "#ffffff", ink: "#3a3631" };
export function inkFor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.55 ? "#2f2a2d" : "#ffffff";
}
export function pantoneTheme(p: Pantone): Theme {
  return { kind: "solid", bg: p.hex, ink: inkFor(p.hex) };
}
