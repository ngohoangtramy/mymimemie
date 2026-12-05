import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/photobooth/site-shell";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — my mi me mie" },
      {
        name: "description",
        content: "Say hello to my mi me mie, share feedback or ask about the photobooth.",
      },
      { property: "og:title", content: "Contact — my mi me mie" },
      {
        property: "og:description",
        content: "Say hello to my mi me mie, share feedback or ask about the photobooth.",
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
        <h1>say a little hello</h1>
        <p>found a bug? have a hamster suggestion? or just want to say hi?</p>
        <h2>
          <a
            href="mailto:ngohoangtramyy@gmail.com"
            className="underline decoration-border underline-offset-4"
          >
            ngohoangtramyy@gmail.com
          </a>
        </h2>
        <p>no need to send your photos. they're your little keepsakes.</p>
      </main>
    </SiteShell>
  );
}
