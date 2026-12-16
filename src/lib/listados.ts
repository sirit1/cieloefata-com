/**
 * Lo que las páginas de listado enlazan, en el mismo orden en que se pinta.
 * El JSON-LD de la colección usa estas listas para no anunciar piezas que la página no muestra.
 */
import { esTratado } from "@/lib/clasificacion";
import { ESTUDIOS_DRIVE } from "@/lib/catalogo";
import { ESTUDIOS_INDICE, indiceEstudio, type IndiceEstudio } from "@/lib/estudios-indice";
import { TRATADOS_INDICE } from "@/lib/tratados-indice";

export type EnlaceLista = { name: string; path: string };

/** Estudios del índice de /estudios, sin los que la casa rotula como tratado. */
export function estudiosDelIndice(): IndiceEstudio[] {
  return [
    ...ESTUDIOS_DRIVE.map((slug) => indiceEstudio(slug)).filter((s): s is IndiceEstudio => Boolean(s)),
    ...ESTUDIOS_INDICE.filter((s) => Boolean(s.obraHref)),
  ].filter((s) => !esTratado(s.slug));
}

/** Versículos muy citados que /estudios lista como estudios breves. */
export function brevesDelIndice() {
  return TRATADOS_INDICE.filter((t) => !esTratado(t.slug));
}

export function enlacesEstudios(): EnlaceLista[] {
  const vistos = new Set<string>();
  const out: EnlaceLista[] = [];
  const add = (name: string, path: string) => {
    if (vistos.has(path)) return;
    vistos.add(path);
    out.push({ name, path });
  };
  for (const s of estudiosDelIndice()) add(`${s.title} · ${s.ref}`, s.obraHref ?? `/estudios/${s.slug}`);
  for (const t of brevesDelIndice()) add(`${t.title} · ${t.ref}`, `/tratados/${t.slug}`);
  return out;
}
