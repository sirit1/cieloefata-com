import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/curso/audio/$dia")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { redirigirAudioLeccion } =
          await import("@/lib/curso/audio-publico");
        return redirigirAudioLeccion(params.dia);
      },
      HEAD: async ({ params }) => {
        const { redirigirAudioLeccion } =
          await import("@/lib/curso/audio-publico");
        return redirigirAudioLeccion(params.dia);
      },
    },
  },
});
