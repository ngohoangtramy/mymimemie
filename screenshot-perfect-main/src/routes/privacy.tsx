import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/photobooth/site-shell";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — my mi me mie" },
      {
        name: "description",
        content:
          "Your camera and photos stay on your device. Learn how my mi me mie handles your pictures.",
      },
      { property: "og:title", content: "Privacy — my mi me mie" },
      {
        property: "og:description",
        content:
          "Your camera and photos stay on your device. Learn how my mi me mie handles your pictures.",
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
        <h1>your photos are yours.</h1>
        <p>
          your camera is only accessed when you enter the booth and give permission. we use the
          video feed to take your four photos, and never record audio.
        </p>
        <h2>nothing gets uploaded</h2>
        <p>
          captured photos and decorated compositions are processed in your browser. we don't send
          them to a server, save them in an online gallery, or use them to train anything.
        </p>
        <h2>when you're done</h2>
        <p>
          the camera turns off after the fourth picture or when you leave the booth. your photos
          remain in memory while you edit, and are cleared when you restart, leave the page, or
          close the tab. downloaded files stay wherever you save them on your device.
        </p>
        <h2>no accounts, no photo tracking</h2>
        <p>
          there's no sign-up, no account, and no photo database. fonts and meme images are
          downloaded from hosting services, which may receive standard connection information like
          your IP address. these services do not receive your camera feed or captured photos.
        </p>
      </main>
    </SiteShell>
  );
}
