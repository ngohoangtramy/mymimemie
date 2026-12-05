import { STAR_COUNT, type Theme } from "./themes";
export const PHOTO_COUNT = 4;
export const COUNTDOWN_SECONDS = 3;
export const REF_COUNTDOWN_SECONDS = 5;
export const BETWEEN_PHOTOS_MS = 1200;
export const FORMATS = {
  story: { width: 1080, height: 1920, label: "story", ratio: "9:16" },
  post: { width: 1080, height: 1350, label: "post", ratio: "4:5" },
  strip: { width: 600, height: 1800, label: "original strip", ratio: "original" },
} as const;
export type Format = keyof typeof FORMATS;
export type Mode = "plain" | "refs" | "guest";
export type Choice = { mode: Mode; id: string };
export type PoseSpec = { url: string; side: "left" | "right"; flip?: boolean };
export const SITE_NAME = "my mi me mie";
export const countdownFor = (mode: Mode) =>
  mode === "plain" ? COUNTDOWN_SECONDS : REF_COUNTDOWN_SECONDS;
export const columnsFor = (mode: Mode) => (mode === "refs" ? 2 : 1);
export type Sticker = {
  id: number;
  kind: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
};
export const STICKER_NAMES = [
  "just a little guy",
  "snack time",
  "absolutely shocked",
  "not impressed",
  "sleepy bean",
  "flower delivery",
];
export function hamsterSvg(kind = 0) {
  const face =
    kind === 2
      ? '<ellipse cx="41" cy="49" rx="3" ry="5"/><ellipse cx="60" cy="49" rx="3" ry="5"/><ellipse cx="50" cy="64" rx="5" ry="6" fill="none"/>'
      : kind === 3
        ? '<path d="M35 48h10m10 0h10M45 65h12" fill="none"/>'
        : kind === 4
          ? '<path d="m34 49 4 3 6-3m12 0 4 3 6-3M46 65q5 3 9 0" fill="none"/>'
          : '<circle cx="40" cy="49" r="2"/><circle cx="60" cy="49" r="2"/><path d="M44 62q6 7 12 0" fill="none"/>';
  const prop =
    kind === 1
      ? '<path d="m36 72 14-12 15 13-13 13Z" fill="var(--secondary)"/><path d="m46 69 8 7m-13 1 8 6"/>'
      : kind === 5
        ? '<path d="M54 83 70 58"/><path d="M66 68q15-9 15 0-9 6-15 0" fill="var(--green)"/><path d="M69 53c-13-11 1-19 4-8 11-10 18 4 6 9 10 9-4 17-8 6-10 7-15-5-2-7Z" fill="var(--primary)"/>'
        : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g stroke="var(--foreground)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 35c-14-18 7-30 15-14 6-3 13-3 19 0 10-17 28-3 14 15 8 10 12 25 7 37-5 12-21 16-31 16-17 0-31-6-32-21-1-12 1-23 8-33Z" fill="var(--background)"/><path d="M26 30q-7-10 3-12m43 13q8-8 0-12" fill="none"/><ellipse cx="31" cy="59" rx="6" ry="4" fill="var(--primary)" stroke="none"/><ellipse cx="70" cy="59" rx="6" ry="4" fill="var(--primary)" stroke="none"/><path d="m47 56 3 3 3-3Z" fill="var(--foreground)"/>${face}<path d="m23 77 8-3m38 0 8 4M34 88l-3 4m35-5 3 4" fill="none"/>${prop}</g></svg>`;
}
export function getCanvasSize(format: Format, columns = 1) {
  const { width, height } = FORMATS[format];
  return format === "strip" ? { width: width * columns, height } : { width, height };
}
export function getStripRect(format: Format, columns = 1) {
  const { width, height } = getCanvasSize(format, columns);
  if (format === "strip") return { x: 0, y: 0, width, height };
  const h = format === "story" ? 1540 : 1110;
  const w = (h / 3) * columns;
  return { x: (width - w) / 2, y: (height - h) / 2, width: w, height: h };
}
function image(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("An image couldn’t load. Try again."));
    img.src = src;
  });
}
function cover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale,
    sh = h / scale;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}
const FONT = '"Gaegu", sans-serif';
function roundPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
type Box = { x: number; y: number; width: number; height: number };
function speckle(ctx: CanvasRenderingContext2D, r: Box, s: number) {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  for (let i = 0; i < 1400; i++) ctx.fillRect(r.x + rand() * r.width, r.y + rand() * r.height, 2 * s, 2 * s);
  ctx.fillStyle = "rgba(90,120,160,0.18)";
  for (let i = 0; i < 900; i++) ctx.fillRect(r.x + rand() * r.width, r.y + rand() * r.height, 2 * s, 2 * s);
}
function drawStars(ctx: CanvasRenderingContext2D, sprites: HTMLImageElement[], r: Box, columns: number, s: number) {
  if (!sprites.length) return;
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const order = sprites.map((_, i) => i).sort(() => rand() - 0.5);
  let k = 0;
  ctx.save();
  ctx.beginPath();
  ctx.rect(r.x, r.y, r.width, r.height);
  ctx.clip();
  for (let col = 0; col < columns; col++) {
    const x0 = r.x + col * 600 * s;
    for (let y = 30; y < 1790; y += 130 + rand() * 40) {
      for (const edge of [0, 1]) {
        const img = sprites[order[k++ % order.length]!]!;
        const size = (90 + rand() * 50) * s;
        const k2 = size / Math.max(img.width, img.height);
        const cx = edge === 0 ? x0 + (6 + rand() * 22) * s : x0 + (594 - rand() * 22) * s;
        const cy = r.y + (y + rand() * 30) * s;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((rand() - 0.5) * 0.9);
        ctx.drawImage(img, (-img.width * k2) / 2, (-img.height * k2) / 2, img.width * k2, img.height * k2);
        ctx.restore();
      }
    }
  }
  ctx.restore();
}
function drawBoard(ctx: CanvasRenderingContext2D, theme: Theme, base: string, r: Box, s: number, bg?: HTMLImageElement) {
  if (theme.kind === "image" && bg) return cover(ctx, bg, r.x, r.y, r.width, r.height);
  if (theme.kind === "gradient") {
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.height);
    g.addColorStop(0, theme.bg);
    g.addColorStop(1, theme.bg2 ?? theme.bg);
    ctx.fillStyle = g;
  } else ctx.fillStyle = base;
  ctx.fillRect(r.x, r.y, r.width, r.height);
  if (theme.kind === "speckle") speckle(ctx, r, s);
}
export async function renderComposition(
  canvas: HTMLCanvasElement,
  photos: string[],
  format: Format,
  stickers: Sticker[],
  opts: { mode: Mode; theme: Theme; refs?: string[]; poses?: PoseSpec[]; label?: string | undefined },
) {
  const { mode, theme } = opts;
  const columns = columnsFor(mode);
  const { width, height } = getCanvasSize(format, columns);
  const colors = getComputedStyle(document.documentElement);
  const color = (name: string) => colors.getPropertyValue(name).trim();
  try {
    await document.fonts?.load(`32px "Gaegu"`);
  } catch {
    /* fall back to the default font */
  }
  const images = await Promise.all(photos.map(image));
  const refImages = mode === "refs" ? await Promise.all((opts.refs ?? []).map(image)) : [];
  const poses = mode === "guest" ? (opts.poses ?? []) : [];
  const poseImages = await Promise.all(poses.map((p) => image(p.url)));
  const bgImg = theme.kind === "image" && theme.img ? await image(theme.img) : undefined;
  const starImgs =
    theme.kind === "stars"
      ? await Promise.all(Array.from({ length: STAR_COUNT }, (_, i) => image(`/frames/stars/s-${i}.webp`)))
      : [];
  const stickerImages = await Promise.all(
    stickers.map((st) => {
      const svg = hamsterSvg(st.kind).replace(/var\((--[\w-]+)\)/g, (_, name: string) => color(name));
      return image(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
    }),
  );
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser couldn’t make the photo strip.");
  const paper = theme.kind === "paper";
  const ink = paper ? color("--foreground") : theme.ink;
  ctx.fillStyle = color("--background");
  ctx.fillRect(0, 0, width, height);
  const strip = getStripRect(format, columns);
  const s = strip.width / (600 * columns);
  drawBoard(ctx, theme, paper ? color("--paper") : theme.bg, strip, s, bgImg);
  ctx.strokeStyle = ink;
  ctx.globalAlpha = paper ? 1 : 0.35;
  ctx.lineWidth = Math.max(1, s);
  ctx.strokeRect(strip.x + 1, strip.y + 1, strip.width - 2, strip.height - 2);
  ctx.globalAlpha = 1;
  const guest = mode === "guest";
  const inset = theme.inset ?? 25;
  const ww = 600 - 2 * inset;
  const wh = Math.round((ww * 2) / 3);
  const gap = 20 + (inset - 25) * 0.3;
  const top = inset + (inset - 25) * 0.5;
  const rect = (col: number, i: number) => ({
    x: strip.x + (col * 600 + inset) * s,
    y: strip.y + (top + i * (wh + gap)) * s,
    w: ww * s,
    h: wh * s,
  });
  type R = ReturnType<typeof rect>;
  const drawPose = (img: HTMLImageElement, r: R, p: PoseSpec) => {
    let h = r.h * 0.96;
    let w = (h * img.width) / img.height;
    if (w > r.w * 0.62) {
      w = r.w * 0.62;
      h = (w * img.height) / img.width;
    }
    const x = p.side === "right" ? r.x + r.w - w - 6 * s : r.x + 6 * s;
    const y = r.y + r.h - h;
    if (p.flip) {
      ctx.save();
      ctx.translate(x + w / 2, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, -w / 2, y, w, h);
      ctx.restore();
    } else ctx.drawImage(img, x, y, w, h);
  };
  const drawRef = (img: HTMLImageElement, r: R) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(r.x, r.y, r.w, r.h);
    if (img.width / img.height >= 1.3) cover(ctx, img, r.x, r.y, r.w, r.h);
    else {
      const k = Math.min(r.w / img.width, r.h / img.height);
      ctx.drawImage(img, r.x + (r.w - img.width * k) / 2, r.y + (r.h - img.height * k) / 2, img.width * k, img.height * k);
    }
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1, 1.5 * s);
    ctx.strokeRect(r.x, r.y, r.w, r.h);
  };
  for (let col = 0; col < columns; col++) {
    for (let i = 0; i < 4; i++) {
      const r = rect(col, i);
      if (guest) {
        ctx.save();
        roundPath(ctx, r.x, r.y, r.w, r.h, 16 * s);
        ctx.fillStyle = "#f7f9fb";
        ctx.fill();
        ctx.clip();
        if (images[i]) cover(ctx, images[i]!, r.x, r.y, r.w, r.h);
        const pose = poses[i];
        const cut = poseImages[i];
        if (cut && pose) drawPose(cut, r, pose);
        ctx.restore();
      } else if (col === 0) {
        if (images[i]) cover(ctx, images[i]!, r.x, r.y, r.w, r.h);
      } else if (refImages[i]) drawRef(refImages[i]!, r);
    }
    if (col === columns - 1) drawStars(ctx, starImgs, strip, columns, s);
    const cx = strip.x + (col * 600 + 300) * s;
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    if (theme.shadow) {
      ctx.shadowColor = "rgba(0,0,0,0.35)";
      ctx.shadowBlur = 6 * s;
    }
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
    if (opts.label) {
      ctx.font = `${44 * s}px ${FONT}`;
      ctx.fillText(opts.label, cx, strip.y + 1655 * s);
      ctx.font = `${24 * s}px ${FONT}`;
      ctx.fillText(`${SITE_NAME} · ${date}`, cx, strip.y + 1704 * s);
    } else {
      ctx.font = `${34 * s}px ${FONT}`;
      ctx.fillText(SITE_NAME, cx, strip.y + 1650 * s);
      ctx.font = `${23 * s}px ${FONT}`;
      ctx.fillText(date, cx, strip.y + 1694 * s);
    }
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
  }
  stickers.forEach((sticker, i) => {
    const img = stickerImages[i];
    if (!img) return;
    const size = (width * sticker.size) / 100;
    ctx.save();
    ctx.translate((width * sticker.x) / 100, (height * sticker.y) / 100);
    ctx.rotate((sticker.rotation * Math.PI) / 180);
    ctx.drawImage(img, -size / 2, -size / 2, size, size);
    ctx.restore();
  });
}
export function canvasBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Couldn’t save the photos. Try again."))),
      "image/png",
    ),
  );
}
export async function deliverPhoto(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type });
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: SITE_NAME });
      return;
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
