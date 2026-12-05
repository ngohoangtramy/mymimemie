import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Download, RotateCcw, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FORMATS,
  STICKER_NAMES,
  renderComposition,
  canvasBlob,
  deliverPhoto,
  getCanvasSize,
  columnsFor,
  type Format,
  type Choice,
  type PoseSpec,
  type Sticker,
} from "@/lib/photobooth";
import { BLISS, PANTONE, PAPER, STARS, pantoneTheme } from "@/lib/themes";
import { GUESTS } from "./guests";
import { Hamster } from "./doodles";
export function Editor({
  photos,
  choice,
  refs,
  poses,
  onRetake,
}: {
  photos: string[];
  choice: Choice;
  refs: string[];
  poses: PoseSpec[];
  onRetake: () => void;
}) {
  const mode = choice.mode;
  const guest = mode === "guest" ? GUESTS[choice.id] : undefined;
  const [pantone, setPantone] = useState<string | null>(null);
  const picked = PANTONE.find((p) => p.id === pantone);
  const theme =
    pantone === "bliss" ? BLISS : pantone === "stars" ? STARS : picked ? pantoneTheme(picked) : (guest?.theme ?? PAPER);
  const label = guest ? `with ${guest.name}` : undefined;
  const [format, setFormat] = useState<Format>("strip");
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const currentSticker = stickers.find((s) => s.id === selected);
  useEffect(() => {
    let cancelled = false;
    setBlob(null);
    setError("");
    async function draw() {
      try {
        await document.fonts.ready;
        const staging = document.createElement("canvas");
        await renderComposition(staging, photos, format, stickers, { mode, theme, refs, poses, label });
        const output = await canvasBlob(staging);
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = staging.width;
        canvas.height = staging.height;
        canvas.getContext("2d")?.drawImage(staging, 0, 0);
        setBlob(output);
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
      }
    }
    void draw();
    return () => {
      cancelled = true;
    };
  }, [photos, format, stickers, mode, theme, refs, poses, label]);
  function addSticker(kind: number) {
    const id = ++idRef.current;
    setStickers((prev) => [...prev, { id, kind, x: 55, y: 45, size: 19, rotation: 0 }]);
    setSelected(id);
  }
  function updateSticker(patch: Partial<Sticker>) {
    setStickers((prev) => prev.map((s) => (s.id === selected ? { ...s, ...patch } : s)));
  }
  function startDrag(e: PointerEvent<HTMLButtonElement>, sticker: Sticker) {
    const bounds = areaRef.current?.getBoundingClientRect();
    if (!bounds) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setSelected(sticker.id);
    drag.current = {
      id: sticker.id,
      dx: ((e.clientX - bounds.left) / bounds.width) * 100 - sticker.x,
      dy: ((e.clientY - bounds.top) / bounds.height) * 100 - sticker.y,
    };
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current,
      bounds = areaRef.current?.getBoundingClientRect();
    if (!d || !bounds) return;
    const x = Math.min(96, Math.max(4, ((e.clientX - bounds.left) / bounds.width) * 100 - d.dx));
    const y = Math.min(96, Math.max(4, ((e.clientY - bounds.top) / bounds.height) * 100 - d.dy));
    setStickers((prev) => prev.map((s) => (s.id === d.id ? { ...s, x, y } : s)));
  }
  async function download() {
    if (!blob) return;
    setSaving(true);
    try {
      await deliverPhoto(blob, `mi-mi-mi-mi-${format}.png`);
    } catch {
      setError("Couldn’t save that. Try downloading again.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <section className="session">
      <div className="session-top">
        <Button variant="ghost" size="sm" onClick={onRetake}>
          <ArrowLeft />
          retake
        </Button>
      </div>
      <div className="editor-grid">
        <div>
          <div
            className="composition"
            ref={areaRef}
            style={{ width: format === "strip" ? 230 * columnsFor(mode) : 340 }}
          >
            <canvas ref={canvasRef} aria-label="Your finished photo composition" />
            {editing &&
              stickers.map((sticker) => (
                <button
                  key={sticker.id}
                  className="composition-handle"
                  aria-label={`Move ${STICKER_NAMES[sticker.kind] ?? "hamster"}`}
                  title="Move hamster"
                  style={{
                    left: `${sticker.x}%`,
                    top: `${sticker.y}%`,
                    width: `${sticker.size}%`,
                    aspectRatio: "1",
                    transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg)`,
                    borderStyle: selected === sticker.id ? "dashed" : "none",
                  }}
                  onPointerDown={(e) => startDrag(e, sticker)}
                  onPointerMove={move}
                  onPointerUp={() => {
                    drag.current = null;
                  }}
                  onPointerCancel={() => {
                    drag.current = null;
                  }}
                  onKeyDown={(e) => {
                    const delta = e.shiftKey ? 5 : 1;
                    const offsets: Record<string, [number, number]> = {
                      ArrowLeft: [-delta, 0],
                      ArrowRight: [delta, 0],
                      ArrowUp: [0, -delta],
                      ArrowDown: [0, delta],
                    };
                    const offset = offsets[e.key];
                    if (offset) {
                      e.preventDefault();
                      setStickers((prev) =>
                        prev.map((s) =>
                          s.id === sticker.id
                            ? {
                                ...s,
                                x: Math.min(96, Math.max(4, s.x + offset[0])),
                                y: Math.min(96, Math.max(4, s.y + offset[1])),
                              }
                            : s,
                        ),
                      );
                    }
                  }}
                />
              ))}
          </div>
        </div>
        <aside className="editor-panel">
          <section>
            <h2>size</h2>
            <div className="segmented" aria-label="Export format">
              {(Object.keys(FORMATS) as Format[]).map((key) => (
                <Button
                  key={key}
                  variant="outline"
                  size="sm"
                  className={format === key ? "selected-control" : ""}
                  aria-pressed={format === key}
                  onClick={() => setFormat(key)}
                >
                  {FORMATS[key].label}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {getCanvasSize(format, columnsFor(mode)).width} × {getCanvasSize(format, columnsFor(mode)).height} px
            </p>
          </section>
          <section>
            <h2>frame color</h2>
            <div className="pantone-row">
              <button
                className={`pantone-card default${pantone === null ? " on" : ""}`}
                aria-pressed={pantone === null}
                onClick={() => setPantone(null)}
              >
                <span className="pc-chip" style={{ background: guest?.theme.bg ?? "#fff" }} />
                <span className="pc-label">
                  <b>default</b>
                </span>
              </button>
              <button
                className={`pantone-card photo${pantone === "bliss" ? " on" : ""}`}
                aria-pressed={pantone === "bliss"}
                onClick={() => setPantone("bliss")}
              >
                <span className="pc-chip" style={{ backgroundImage: "url(/frames/bliss.jpg)" }} />
                <span className="pc-label">
                  <b>bliss</b>
                </span>
              </button>
              <button
                className={`pantone-card photo${pantone === "stars" ? " on" : ""}`}
                aria-pressed={pantone === "stars"}
                onClick={() => setPantone("stars")}
              >
                <span className="pc-chip stars" style={{ backgroundImage: "url(/frames/stars/s-4.webp), url(/frames/stars/s-9.webp)" }} />
                <span className="pc-label">
                  <b>stars</b>
                </span>
              </button>
              {PANTONE.map((p) => (
                <button
                  key={p.id}
                  className={`pantone-card${pantone === p.id ? " on" : ""}`}
                  style={{ background: p.hex }}
                  aria-pressed={pantone === p.id}
                  title={p.name}
                  onClick={() => setPantone(p.id)}
                >
                  <span className="pc-chip" style={{ background: p.hex }} />
                  <span className="pc-label">
                    <b>PANTONE®</b>
                    <small>{p.code}</small>
                    <small>{p.name}</small>
                  </span>
                </button>
              ))}
            </div>
          </section>
          <Button variant="doodle" onClick={() => setEditing(!editing)}>
            {editing ? "done" : "decorate"}
            <span>✧</span>
          </Button>
          {editing && (
            <>
              <section>
                <h2>hamsters</h2>
                <div className="sticker-library">
                  {STICKER_NAMES.map((name, i) => (
                    <Button
                      key={name}
                      variant="ghost"
                      aria-label={`Add ${name}`}
                      title={name}
                      onClick={() => addSticker(i)}
                    >
                      <Hamster kind={i} />
                    </Button>
                  ))}
                </div>
              </section>
              {currentSticker && (
                <div className="sticker-controls">
                  <label>
                    size
                    <input
                      aria-label="Sticker size"
                      type="range"
                      min="8"
                      max="45"
                      value={currentSticker.size}
                      onChange={(e) => updateSticker({ size: Number(e.target.value) })}
                    />
                  </label>
                  <label>
                    rotation
                    <input
                      aria-label="Sticker rotation"
                      type="range"
                      min="-180"
                      max="180"
                      value={currentSticker.rotation}
                      onChange={(e) => updateSticker({ rotation: Number(e.target.value) })}
                    />
                  </label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setStickers((prev) => prev.filter((s) => s.id !== selected));
                      setSelected(null);
                    }}
                  >
                    <Trash2 />
                    remove
                  </Button>
                </div>
              )}
            </>
          )}
          <Button size="lg" disabled={!blob || saving} onClick={() => void download()}>
            <Download />
            {saving ? "saving…" : blob ? "download" : "making…"}
          </Button>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button variant="ghost" onClick={onRetake}>
            <RotateCcw />
            take another
          </Button>
        </aside>
      </div>
    </section>
  );
}
