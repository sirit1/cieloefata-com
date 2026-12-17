import { createFileRoute } from "@tanstack/react-router";
import { renderPodcastRss } from "@/lib/podcast-feed";

function respuesta(xml: string, conCuerpo: boolean) {
  return new Response(conCuerpo ? xml : null, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Content-Length": String(new TextEncoder().encode(xml).byteLength),
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export const Route = createFileRoute("/podcast.xml")({
  server: {
    handlers: {
      GET: async () => respuesta(renderPodcastRss(), true),
      HEAD: async () => respuesta(renderPodcastRss(), false),
    },
  },
});
