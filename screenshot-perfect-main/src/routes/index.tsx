import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/photobooth/site-shell";
import { BoothDrawing } from "@/components/photobooth/doodles";
import { CameraSession } from "@/components/photobooth/camera";
import { Editor } from "@/components/photobooth/editor";
import { Picker } from "@/components/photobooth/picker";
import type { Choice, PoseSpec } from "@/lib/photobooth";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "my mi me mie" },
      {
        name: "description",
        content:
          "Copy a random meme pose, take four photos, and keep your own photo strip.",
      },
      { property: "og:title", content: "my mi me mie" },
      {
        property: "og:description",
        content:
          "Copy a random meme pose, take four photos, and keep your own photo strip.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const [step, setStep] = useState<"home" | "mode" | "camera" | "editor">("home");
  const [choice, setChoice] = useState<Choice>({ mode: "plain", id: "plain" });
  const [poses, setPoses] = useState<PoseSpec[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [refs, setRefs] = useState<string[]>([]);
  useEffect(() => {
    if (photos.length === 0) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [photos]);
  function home() {
    setPhotos([]);
    setStep("home");
  }
  function retake() {
    if (window.confirm("retake all four? this will clear your current photos and decorations.")) {
      setPhotos([]);
      setStep("camera");
    }
  }
  return (
    <SiteShell>
      {step === "home" ? (
        <main>
          <section className="welcome">
            <h1>
              hi, welcome to my mi me mie<span className="tiny-spark">✧</span>
            </h1>
          </section>
          <section className="booth-column booth-solo">
            <BoothDrawing />
            <Button className="booth-enter" variant="doodle" onClick={() => setStep("mode")}>
              enter <ArrowRight />
            </Button>
          </section>
        </main>
      ) : step === "mode" ? (
        <Picker
          onBack={home}
          onPick={(c) => {
            setChoice(c);
            setStep("camera");
          }}
        />
      ) : step === "camera" ? (
        <CameraSession
          choice={choice}
          onExit={home}
          onComplete={(shots, picked, posed) => {
            setPhotos(shots);
            setRefs(picked);
            setPoses(posed);
            setStep("editor");
          }}
        />
      ) : (
        <Editor photos={photos} choice={choice} refs={refs} poses={poses} onRetake={retake} />
      )}
    </SiteShell>
  );
}
