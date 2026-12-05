import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/photobooth/site-shell";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About my mi me mie" },
      {
        name: "description",
        content:
          "Meet my mi me mie: a small, personal photobooth made for friends, silly poses and little keepsakes.",
      },
      { property: "og:title", content: "About my mi me mie" },
      {
        property: "og:description",
        content:
          "Meet my mi me mie: a small, personal photobooth made for friends, silly poses and little keepsakes.",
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
        <h1>a tiny corner of the internet</h1>
        <p>
          hi, this is my mi me mie. this is my little photobooth — somewhere to take a few pictures with your
          favourite people, make questionable faces, and keep a little moment.
        </p>
        <p>
          it's a bit of a korean photobooth, a bit of a scrapbook, and a bit of whatever meme i'm
          currently thinking about.
        </p>
        <h2>four poses. zero pressure.</h2>
        <p>
          come as you are. add a hamster if you feel like it. or don't. the pictures are the point.
        </p>
        <p>made with ♡ by my mi me mie</p>
      </main>
    </SiteShell>
  );
}
