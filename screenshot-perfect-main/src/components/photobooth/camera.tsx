import { useEffect, useMemo, useRef, useState } from "react";
import { Camera, SwitchCamera, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PHOTO_COUNT,
  BETWEEN_PHOTOS_MS,
  countdownFor,
  type Choice,
  type PoseSpec,
} from "@/lib/photobooth";
import { Hamster } from "./doodles";
import { DUO, TRIO, pickRandom } from "./memes";
import { guestPoses } from "./guests";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export function CameraSession({
  choice,
  onComplete,
  onExit,
}: {
  choice: Choice;
  onComplete: (photos: string[], refs: string[], poses: PoseSpec[]) => void;
  onExit: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const alive = useRef(true);
  const requesting = useRef(false);
  const runRef = useRef(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");
  const [facing, setFacing] = useState<"user" | "environment">("user");
  const [switchable, setSwitchable] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [flash, setFlash] = useState(false);
  const mode = choice.mode;
  const refs = useMemo(
    () => (mode === "refs" ? pickRandom(choice.id === "trio" ? TRIO : DUO, PHOTO_COUNT) : []),
    [mode, choice.id],
  );
  const poses = useMemo(() => (mode === "guest" ? guestPoses(choice.id, PHOTO_COUNT) : []), [mode, choice.id]);
  const [revealed, setRevealed] = useState(1);
  function stop() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }
  async function requestCamera(nextFacing: "user" | "environment") {
    if (requesting.current) return;
    requesting.current = true;
    setStatus("loading");
    setError("");
    stop();
    try {
      if (!navigator.mediaDevices?.getUserMedia)
        throw new Error(
          "Your browser can’t open a camera here. Try Safari or Chrome over a secure connection.",
        );
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: nextFacing },
          width: { ideal: 1920 },
          height: { ideal: 1440 },
        },
      });
      if (!alive.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) {
        stop();
        return;
      }
      video.srcObject = stream;
      await video.play();
      const devices = await navigator.mediaDevices.enumerateDevices();
      setSwitchable(devices.filter((d) => d.kind === "videoinput").length > 1);
      setFacing(nextFacing);
      setStatus("ready");
    } catch (e) {
      if (!alive.current) return;
      stop();
      setStatus("error");
      if (e instanceof DOMException && (e.name === "NotAllowedError" || e.name === "SecurityError"))
        setError(
          "the camera door is closed. allow camera access in your browser settings, then try again.",
        );
      else if (e instanceof DOMException && e.name === "NotFoundError")
        setError("no camera found. connect one, then give it another try.");
      else if (e instanceof DOMException && e.name === "NotReadableError")
        setError("your camera is busy somewhere else. close the other app and try again.");
      else setError(e instanceof Error ? e.message : "couldn’t open your camera. try again?");
    } finally {
      requesting.current = false;
    }
  }
  useEffect(() => {
    alive.current = true;
    void requestCamera("user");
    return () => {
      alive.current = false;
      stop();
    };
  }, []);
  async function start() {
    if (runRef.current || status !== "ready") return;
    runRef.current = true;
    setRunning(true);
    setPhotos([]);
    setRevealed(1);
    const shots: string[] = [];
    try {
      for (let i = 0; i < PHOTO_COUNT; i++) {
        if (!alive.current) return;
        if (i > 0) {
          setRevealed(i + 1);
          await wait(BETWEEN_PHOTOS_MS);
        }
        for (let n = countdownFor(mode); n > 0; n--) {
          if (!alive.current) return;
          setCountdown(n);
          await wait(1000);
        }
        if (!alive.current) return;
        setCountdown(null);
        const video = videoRef.current;
        if (
          !video ||
          video.videoWidth === 0 ||
          !streamRef.current?.getVideoTracks().some((t) => t.readyState === "live")
        )
          throw new Error("your camera stopped. try opening it again.");
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("couldn’t capture that photo. try again.");
        if (facing === "user") {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, 0, 0);
        shots.push(canvas.toDataURL("image/jpeg", 0.95));
        setPhotos([...shots]);
        setFlash(true);
        await wait(250);
        if (!alive.current) return;
        setFlash(false);
      }
      if (alive.current) {
        stop();
        onComplete(shots, refs, poses);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "something interrupted your photos. try again.");
      setStatus("error");
    } finally {
      runRef.current = false;
      if (alive.current) {
        setRunning(false);
        setCountdown(null);
      }
    }
  }
  const current = Math.min(photos.length, PHOTO_COUNT - 1);
  const dual = mode === "refs";
  return (
    <section className="session shoot">
      <div className="session-top">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            if (!running || window.confirm("leave the booth and clear these photos?")) onExit();
          }}
        >
          <ArrowLeft />
          back
        </Button>
        <span>
          {photos.length} / {PHOTO_COUNT}
        </span>
      </div>
      <div className="shoot-grid">
        <div className="shoot-main">
          <div className="camera-frame">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={facing === "user" ? "mirrored" : ""}
              aria-label="Live camera preview"
            />
            {status !== "ready" && (
              <div className="camera-empty">
                <Hamster kind={status === "error" ? 3 : 0} />
                {status === "loading" ? (
                  <p>opening the curtain…</p>
                ) : (
                  <>
                    <p role="alert">{error}</p>
                    <Button variant="doodle" onClick={() => void requestCamera(facing)}>
                      try camera again
                    </Button>
                  </>
                )}
              </div>
            )}
            {countdown !== null && (
              <div className="countdown" aria-live="assertive">
                {countdown}
              </div>
            )}
            {flash && <div className="camera-flash" />}
            {mode === "guest" && status === "ready" && poses[current] && (
              <img
                className={`guest-ghost ${poses[current]!.side}${poses[current]!.flip ? " flip" : ""}`}
                src={poses[current]!.url}
                alt=""
              />
            )}
            {mode === "refs" && status === "ready" && (
              <img className="ref-pip" src={refs[current]} alt="Pose reference" />
            )}
          </div>
          <div className="camera-controls">
            <Button
              variant="doodle"
              size="lg"
              disabled={status !== "ready" || running}
              onClick={() => void start()}
            >
              <Camera />
              {running ? `${photos.length} / ${PHOTO_COUNT}` : "start"}
            </Button>
            {switchable && (
              <Button
                variant="outline"
                size="icon"
                title="Switch camera"
                aria-label="Switch camera"
                disabled={running || status === "loading"}
                onClick={() => void requestCamera(facing === "user" ? "environment" : "user")}
              >
                <SwitchCamera />
              </Button>
            )}
          </div>
        </div>
        <div className={`frame-preview${dual ? " dual" : ""}`}>
          {[0, 1].slice(0, dual ? 2 : 1).map((col) => (
            <div className="frame-col" key={col}>
              {Array.from({ length: PHOTO_COUNT }, (_, i) => {
                const src = col === 0 ? photos[i] : i < revealed ? refs[i] : undefined;
                return (
                  <div
                    className={`ref-slot${col === 0 && i === photos.length ? " active" : ""}${
                      col === 1 && i === revealed - 1 && i >= photos.length ? " active" : ""
                    }`}
                    key={i}
                  >
                    {src ? <img src={src} alt={`${col === 0 ? "Photo" : "Reference"} ${i + 1}`} /> : <span>{col === 0 ? i + 1 : "?"}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
