import { BLISS, type Theme } from "@/lib/themes";
import type { PoseSpec } from "@/lib/photobooth";
const files = import.meta.glob("/src/assets/guests/*/*.{png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const byId: Record<string, string[]> = {};
for (const k of Object.keys(files).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
  const id = k.split("/")[4]!;
  (byId[id] ??= []).push(files[k]!);
}
const PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><g fill="#8fa3b8" stroke="#33405c" stroke-width="4" stroke-linejoin="round"><circle cx="100" cy="92" r="46"/><path d="M12 300c0-70 38-112 88-112s88 42 88 112Z"/></g></svg>',
)}`;
export type GuestDef = { id: string; name: string; side: "left" | "right"; theme: Theme };
const def = (id: string, name: string, side: "left" | "right", theme: Theme): GuestDef => ({
  id,
  name,
  side,
  theme,
});
export const GUESTS: Record<string, GuestDef> = {
  hamster: def("hamster", "hamster", "right", { kind: "solid", bg: "#f7d6da", ink: "#6b4a4f" }),
  jb: def("jb", "justin bieber", "right", { kind: "speckle", bg: "#d3e1ee", ink: "#33405c" }),
  seonghyeon: def("seonghyeon", "seonghyeon", "right", { kind: "solid", bg: "#161616", ink: "#f1f1f1" }),
  juhoon: def("juhoon", "juhoon", "right", { kind: "gradient", bg: "#f4f4f4", bg2: "#b4b4b4", ink: "#1c1c1c" }),
  keonho: def("keonho", "keonho", "right", { kind: "gradient", bg: "#fbe3ec", bg2: "#f0b9d1", ink: "#6b2f48" }),
  james: def("james", "james", "left", { kind: "gradient", bg: "#3b3230", bg2: "#221d1c", ink: "#f3ece4" }),
  martin: def("martin", "martin", "left", { kind: "gradient", bg: "#f3eee2", bg2: "#e0d6c0", ink: "#2a2622" }),
  kris: def("kris", "kris jenner", "right", BLISS),
  rob: def("rob", "robert pattinson", "right", { kind: "gradient", bg: "#2a4540", bg2: "#0f1c1d", ink: "#dcece6" }),
};
export function guestPoses(id: string, count: number): PoseSpec[] {
  const g = GUESTS[id]!;
  const pool = byId[id]?.length ? [...byId[id]!] : [PLACEHOLDER];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  const other = g.side === "right" ? "left" : "right";
  return Array.from({ length: count }, (_, i) => {
    const flip = i >= pool.length && i % 2 === 1;
    return { url: pool[i % pool.length]!, side: flip ? other : g.side, flip };
  });
}
