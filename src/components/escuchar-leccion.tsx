import { useEffect, useRef, useState } from "react";
import { rutaAudioLeccion } from "@/lib/curso/audios";

export function EscucharLeccion({ dia }: { dia: number }) {
  const src = rutaAudioLeccion(dia);
  const audio = useRef<HTMLAudioElement>(null);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;
    const el = audio.current;
    if (!el) return;
    void el.play().catch(() => undefined);
  }, [activo]);

  if (!src) return null;

  return (
    <div className="escuchar-leccion-caja">
      <button
        type="button"
        className="escuchar-leccion"
        aria-controls={`audio-leccion-${dia}`}
        onClick={() => setActivo(true)}
      >
        Escuchar la lección
      </button>
      {activo ? (
        <audio
          id={`audio-leccion-${dia}`}
          ref={audio}
          className="escuchar-leccion-audio"
          controls
          autoPlay
          preload="none"
          src={src}
        >
          El audio de esta lección
        </audio>
      ) : null}
    </div>
  );
}
