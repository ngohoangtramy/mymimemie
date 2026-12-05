export const DUO = Array.from({ length: 37 }, (_, i) => `/memes/duo/d-${i}.jpg`);
export const TRIO = Array.from({ length: 6 }, (_, i) => `/memes/trio/t-${i}.jpg`);
export function pickRandom(pool: string[], count: number) {
  const p = [...pool];
  for (let i = p.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j]!, p[i]!];
  }
  return Array.from({ length: count }, (_, i) => p[i % p.length]!);
}
