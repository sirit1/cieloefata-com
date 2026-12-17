import { obraBySlug, obrasDesdeAula, type AulaKind } from "@/lib/content";
import { VERSICULOS } from "@/lib/versiculos";
import { VERSICULOS_CONTEXTO, versiculoContexto } from "@/lib/versiculos-contexto";

export type EnlaceCasa = { href: string; label: string };

function unico(enlaces: readonly EnlaceCasa[]): EnlaceCasa[] {
  const vistos = new Set<string>();
  const out: EnlaceCasa[] = [];
  for (const e of enlaces) {
    if (!e.href || vistos.has(e.href)) continue;
    vistos.add(e.href);
    out.push(e);
  }
  return out;
}

/**
 * Estudios, tratados, obras y versículos que la casa ya relaciona con esta aula.
 * No se inventa un parentesco: sale del mapa de obras, de la ficha del versículo
 * o de un enlace que la página larga ya publica.
 */
export function afinesDeAula(kind: AulaKind | undefined, slug: string | undefined): EnlaceCasa[] {
  if (!kind || !slug) return [];
  const propio = kind === "estudio" ? `/estudios/${slug}` : `/tratados/${slug}`;
  const libros = obrasDesdeAula(kind, slug).map((o) => ({
    href: `/obras/${o.slug}`,
    label: o.title,
  }));
  const claves = VERSICULOS.filter((v) => v.aula?.kind === kind && v.aula.slug === slug).map((v) => ({
    href: `/versiculo/${v.slug}`,
    label: v.ref,
  }));
  const contexto = VERSICULOS_CONTEXTO.flatMap((v) => {
    const href = `/versiculos/${v.slug}`;
    if (kind === "tratado" && v.tratado.slug === slug) return [{ href, label: v.ref }];
    if (v.relacionados.some((r) => r.href === propio)) return [{ href, label: v.ref }];
    return [];
  });
  return unico([...claves, ...contexto, ...libros]).filter((e) => e.href !== propio);
}

/** Tratado del versículo, y los estudios, obras o fichas que esa página ya nombra. */
export function afinesDeVersiculoContexto(slug: string): EnlaceCasa[] {
  const v = versiculoContexto(slug);
  if (!v) return [];
  const tratado: EnlaceCasa = {
    href: `/tratados/${v.tratado.slug}`,
    label: `Tratado: ${v.tratado.title}`,
  };
  const directos = v.relacionados.filter(
    (r) =>
      r.href.startsWith("/estudios/") ||
      r.href.startsWith("/obras/") ||
      r.href.startsWith("/versiculo/"),
  );
  return unico([tratado, ...directos]).filter((e) => e.href !== `/versiculos/${v.slug}`);
}

/** El aula y la obra que la ficha del versículo ya declara. */
export function afinesDeVersiculo(slug: string): EnlaceCasa[] {
  const v = VERSICULOS.find((x) => x.slug === slug);
  if (!v) return [];
  const out: EnlaceCasa[] = [];
  if (v.aula?.kind === "estudio") {
    out.push({ href: `/estudios/${v.aula.slug}`, label: `Estudio de ${v.aula.title}` });
  } else if (v.aula?.kind === "tratado") {
    out.push({ href: `/tratados/${v.aula.slug}`, label: `Tratado: ${v.aula.title}` });
  }
  if (v.obra) {
    const obra = obraBySlug(v.obra);
    if (obra) out.push({ href: `/obras/${obra.slug}`, label: obra.title });
  }
  return unico(out);
}

/**
 * Puentes de la ficha que son versículo, estudio o tratado.
 * El método V.E.R.D.A.D. ya está en la misma página y no se repite aquí.
 */
export function afinesDeObra(slug: string): EnlaceCasa[] {
  const obra = obraBySlug(slug);
  if (!obra?.puentes) return [];
  return unico(
    obra.puentes.filter(
      (p) =>
        p.href.startsWith("/versiculos/") ||
        p.href.startsWith("/versiculo/") ||
        p.href.startsWith("/estudios/") ||
        p.href.startsWith("/tratados/"),
    ),
  );
}
