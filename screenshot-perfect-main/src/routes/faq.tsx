import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/photobooth/site-shell";
export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — my mi me mie" },
      {
        name: "description",
        content:
          "Camera permissions, four-photo sessions, hamster stickers and downloading your photos: your questions answered.",
      },
      { property: "og:title", content: "FAQ — my mi me mie" },
      {
        property: "og:description",
        content:
          "Camera permissions, four-photo sessions, hamster stickers and downloading your photos: your questions answered.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return (
    <SiteShell>
      <main className="info-page">
        <h1>a few little answers</h1>
        <details>
          <summary>why isn't my camera opening?</summary>
          <p>
            allow camera access when your browser asks. if you previously blocked it, open your
            browser's site permissions, allow the camera, and press “try camera again”. make sure
            another app isn't using it. Safari and Chrome work best over a secure connection.
          </p>
        </details>
        <details>
          <summary>how do the pictures work?</summary>
          <p>
            enter the booth, get in position, and press “ready, start!”. you'll get a 3, 2, 1
            countdown before each of four pictures, with a little break between poses. your strip
            appears automatically when you're done.
          </p>
        </details>
        <details>
          <summary>can i add a hamster? very important.</summary>
          <p>
            yes. choose “put something silly on it”, then pick a little guy. move it around your
            photos, change its size or rotation, or remove it. the original strip starts with no
            decorations.
          </p>
        </details>
        <details>
          <summary>where does my meme go?</summary>
          <p>
            pick “this is so us” before entering the booth. in the editor, you can add it beside
            your strip, as a small decoration, or with a caption. the original-strip format keeps
            any added meme inside the strip.
          </p>
        </details>
        <details>
          <summary>how do i download my photos?</summary>
          <p>
            choose story (1080 × 1920), post (1080 × 1350), or original strip (600 × 1800), then
            press “download my photos”. you'll get a high-quality PNG. on some phones, a share sheet
            opens — choose Save Image or Save to Files.
          </p>
        </details>
        <details>
          <summary>can i retake them?</summary>
          <p>
            of course. “take another? obviously.” starts a fresh four-photo session. it clears your
            old photos and decorations, so download anything you want to keep first.
          </p>
        </details>
      </main>
    </SiteShell>
  );
}
