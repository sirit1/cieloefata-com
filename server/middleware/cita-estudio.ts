import { defineEventHandler, getRequestURL, sendRedirect } from "h3";
import { destinoSinCita } from "../../src/lib/seo.ts";

/**
 * `?cita=` en un aula no es otra página. RevelatiO la enlaza así, y Google
 * eligió esa URL como canónica el 14 oct 2026. El 301 deja el aviso en `#desde=`.
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  if (!url.pathname.startsWith("/estudios/")) return;
  const destino = destinoSinCita(url.pathname, url.search);
  if (!destino) return;
  return sendRedirect(event, destino, 301);
});
