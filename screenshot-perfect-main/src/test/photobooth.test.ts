import { describe, expect, it } from "vitest";
import {
  FORMATS,
  PHOTO_COUNT,
  COUNTDOWN_SECONDS,
  REF_COUNTDOWN_SECONDS,
  countdownFor,
  getCanvasSize,
  getStripRect,
} from "@/lib/photobooth";
describe("Photobooth session rules", () => {
  it("takes exactly four pictures", () => {
    expect(PHOTO_COUNT).toBe(4);
  });
  it("counts down from three in plain mode", () => {
    expect(COUNTDOWN_SECONDS).toBe(3);
    expect(countdownFor("plain")).toBe(3);
  });
  it("gives five seconds per picture in meme and guest modes", () => {
    expect(REF_COUNTDOWN_SECONDS).toBe(5);
    expect(countdownFor("refs")).toBe(5);
    expect(countdownFor("guest")).toBe(5);
  });
});
describe("Photo export dimensions", () => {
  it("exports a 1080 by 1920 story", () => {
    expect(FORMATS.story.width).toBe(1080);
    expect(FORMATS.story.height).toBe(1920);
  });
  it("exports a 1080 by 1350 post", () => {
    expect(FORMATS.post.width).toBe(1080);
    expect(FORMATS.post.height).toBe(1350);
  });
  it("keeps the original strip dimensions", () => {
    expect(getStripRect("strip")).toEqual({ x: 0, y: 0, width: 600, height: 1800 });
  });
  it("doubles the original width when a reference strip is exported", () => {
    expect(getCanvasSize("strip", 2)).toEqual({ width: 1200, height: 1800 });
    expect(getStripRect("strip", 2)).toEqual({ x: 0, y: 0, width: 1200, height: 1800 });
  });
});
