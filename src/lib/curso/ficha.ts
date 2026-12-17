import { CURSO_NOMBRE, CURSO_PATH, type DiaCurso } from "./index.ts";
import { pageHead, tituloSeccion } from "@/lib/seo";

/** La puerta de registro se puede seguir; no se clasifica. */
export const ROBOTS_PUERTA = "noindex, follow";

/**
 * Ficha del día. El día 1 queda indexable. Del 2 al 30, solo cuando el
 * servidor está sirviendo la puerta (sin alumno) se pide noindex, follow.
 */
export function fichaDia(
  dia: Pick<DiaCurso, "n" | "slug" | "titulo">,
  descripcion: string,
  cerrado: boolean,
) {
  const puerta = dia.n > 1 && cerrado;
  return pageHead({
    path: `${CURSO_PATH}/${dia.slug}`,
    title: tituloSeccion(`Día ${dia.n}: ${dia.titulo} · ${CURSO_NOMBRE}`),
    description: descripcion,
    index: !puerta,
    robots: puerta ? ROBOTS_PUERTA : undefined,
  });
}
