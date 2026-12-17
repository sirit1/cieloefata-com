import { Link } from "@tanstack/react-router";
import { CURSO_NOMBRE } from "@/lib/curso";
import type { EnlaceCasa } from "@/lib/continuacion-estudio";

/**
 * Continuación de estudio hacia el Curso Experto Bíblico.
 * El día 1 se nombra por su título y se lee sin cuenta. El índice es /curso.
 */
export function ContinuacionEstudio({ afines = [] }: { afines?: readonly EnlaceCasa[] }) {
  return (
    <section className="mt-14 border-t border-rule pt-10" aria-label="Continuar el estudio">
      <h2 className="font-serif text-3xl">Continuar el estudio</h2>
      <p className="mt-4 text-lg leading-relaxed">
        El texto que esta página ha abierto se puede seguir estudiando en el{" "}
        <Link to="/curso" className="text-link underline">
          {CURSO_NOMBRE}
        </Link>
        . El primer día,{" "}
        <Link to="/curso/$slug" params={{ slug: "dia-1" }} className="text-link underline">
          La puerta del sabio
        </Link>
        , se lee sin cuenta. Las lecciones se entregan día por día: se lee y se escudriña la
        Escritura a su tiempo, y el índice del curso está en esa misma entrada.
      </p>
      {afines.length > 0 ? (
        <>
          <p className="mt-4 leading-relaxed">
            El mismo pasaje, o el asunto que de él se sigue, está tratado en estas páginas de la casa.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
            {afines.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="text-link underline">
                  {e.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
