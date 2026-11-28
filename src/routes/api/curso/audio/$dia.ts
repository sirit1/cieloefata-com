import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/curso/audio/$dia")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const { traerAudioLeccion } = await import("@/lib/curso/audio-drive");
        return traerAudioLeccion(params.dia, request);
      },
      HEAD: async ({ request, params }) => {
        const { traerAudioLeccion } = await import("@/lib/curso/audio-drive");
        return traerAudioLeccion(params.dia, request);
      },
    },
  },
});
