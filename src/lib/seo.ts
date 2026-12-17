/** Canonical host observed in live crawl: apex 308 → www. */

import { amazonDp } from "@/lib/amazon";

export const SITE_ORIGIN = "https://www.cieloefata.com";
export const SITE_NAME = "Cielo Efata";
export const SITE_TITLE = "Cielo Efata — La Biblia, para ser estudiada";

const AUTHOR_URL = `${SITE_ORIGIN}/nosotros`;

export function canonicalUrl(path = "/"): string {
  const sinBusqueda = (path.split(/[?#]/)[0] || "/").trim();
  const clean = sinBusqueda.startsWith("/") ? sinBusqueda : `/${sinBusqueda}`;
  if (clean === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${clean.replace(/\/+$/, "")}`;
}

/**
 * RevelatiO enlaza aulas con `?cita=`. Google llegó a elegir esa URL como
 * canónica e ignoró el `rel=canonical`. El 301 deja el aviso en el fragmento,
 * que el buscador no indexa.
 */
export function destinoSinCita(pathname: string, search: string): string | null {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  if (!params.has("cita")) return null;
  const cita = (params.get("cita") ?? "").replace(/\s+/g, " ").trim().slice(0, 120);
  params.delete("cita");
  const q = params.toString();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const hash = cita ? `#desde=${encodeURIComponent(cita)}` : "";
  return `${path}${q ? `?${q}` : ""}${hash}`;
}

/** Lee el aviso que el 301 guardó en `#desde=`. No interpreta otra cosa. */
export function llegadaDeHash(hash: string): string | null {
  const marca = "#desde=";
  if (!hash.startsWith(marca)) return null;
  try {
    const texto = decodeURIComponent(hash.slice(marca.length)).replace(/\s+/g, " ").trim();
    return texto ? texto.slice(0, 120) : null;
  } catch {
    return null;
  }
}

export function tituloSeccion(nombre: string) {
  return `${nombre} | ${SITE_NAME}`;
}

export function tituloObra(title: string) {
  return `${title} — libro de Alejandro Sirit | ${SITE_NAME}`;
}

/** Título de un estudio: el nombre del aula, el pasaje y la marca. */
export function tituloEstudio(study: { title: string; ref: string }) {
  return `${study.title} · ${study.ref} | ${SITE_NAME}`;
}

/**
 * Qué responde el estudio y para quién. Sale del aula ya escrita
 * (conclusión, entorno o decisión). No es el versículo pegado.
 */
const PROMESA_ESTUDIO: Record<string, string> = {
  "2-pedro-1": "añadid a vuestra fe virtud, y la fe que no añade se vuelve estéril",
  "filipenses-2": "el himno humilla al yo antes de exaltarlo, para la iglesia de Filipos",
  "santiago-1": "oír y no hacer es engaño de sí, no un retraso, para quien solo escucha",
  "marcos-7": "Jesús abre el oído; el sordo no es el agente, para quien recita Éfata",
  "apocalipsis-5": "el Cordero inmolado toma el rollo, para quien llora porque nadie es digno",
  "1-corintios-12-14": "un solo Espíritu reparte los dones al cuerpo, no al escenario",
  "galatas-5": "el fruto es del Espíritu y no un cartel de virtudes, para quien se mide",
  "2-corintios-12": "la gracia basta y el aguijón permanece, para quien ruega que se quite",
  "viajes-de-pablo": "el Espíritu envía y el reino entra con tribulación, no con un mapa fácil",
  "1-corintios-1-2": "la cruz no se adorna para convencer, para quien mide el brillo del púlpito",
  "teologia-de-la-cruz": "la cruz es locura o poder, y nadie se jacta, para el que se gloria",
  "teologia-de-la-gloria": "la gloria que se adelanta es teatro, para quien ya se corona sin cruz",
  "romanos-8-17": "herederos si padecemos con Cristo, para quien se dice hijo sin la cruz",
};

const CIERRE_ESTUDIO = "Método V.E.R.D.A.D. Enlace al capítulo en RevelatiO.";

/** Descripción de estudio: pasaje, promesa, método y puente a RevelatiO. Unas 155 letras. */
export function descripcionEstudio(study: { slug: string; ref: string }) {
  const promesa = PROMESA_ESTUDIO[study.slug];
  if (!promesa) throw new Error(`Falta la promesa SEO de ${study.slug}`);
  return `Estudio de ${study.ref}: ${promesa}. ${CIERRE_ESTUDIO}`;
}

export function tituloTratado(title: string, tipo: "estudio" | "tratado" = "tratado") {
  return `${title} — ${tipo === "tratado" ? "Tratado" : "Estudio bíblico"} | ${SITE_NAME}`;
}

function norm(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

const ABBR = /^(?:[A-ZÁÉÍÓÚÑ]|Dr|Sr|Sra|Mr|St|vs|cap)$/;

/** Frases completas. No parte siglas (V.E.R.D.A.D.), ni «Dr.», ni un ? pegado a una comilla. */
export function frasesCompletas(text: string): string[] {
  const t = norm(text);
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c !== "." && c !== "!" && c !== "?") continue;
    const after = t[i + 1];
    if (after !== undefined && after !== " ") continue;
    const word = (t.slice(start, i).match(/(\S+)$/)?.[1] ?? "").replace(/^[«"([]+/, "");
    if (word.length <= 2 || ABBR.test(word)) continue;
    const sentence = t.slice(start, i + 1).trim();
    if (sentence) out.push(sentence);
    start = i + 1;
    while (t[start] === " ") start++;
    i = Math.max(start - 1, i);
  }
  return out;
}

/**
 * Entre 120 y 160 caracteres: el tramo más largo de frases seguidas que cabe.
 * Empieza por el texto propio; si no llega, usa frases del detalle ya escrito.
 */
export function metaDescription(primary: string, detalle = ""): string {
  const propias = frasesCompletas(primary);
  const extra = frasesCompletas(detalle).filter((f) => !propias.includes(f));
  const pool = [...propias, ...extra];
  let best = "";
  for (let i = 0; i < pool.length; i++) {
    let acc = "";
    for (let j = i; j < pool.length; j++) {
      const next = acc ? `${acc} ${pool[j]}` : pool[j];
      if (next.length > 160) break;
      acc = next;
    }
    if (acc.length > best.length && (acc.length >= 120 || best.length < 120)) best = acc;
    if (i === 0 && acc.length >= 120) return acc;
  }
  return best;
}

export function amazonDeObra(obra: {
  asinEbook?: string;
  isbnPrint?: string;
}): string | undefined {
  if (obra.asinEbook) return amazonDp(obra.asinEbook);
  if (obra.isbnPrint) return amazonDp(obra.isbnPrint);
  return undefined;
}

export const PERSONA_AUTOR = {
  "@type": "Person" as const,
  name: "Alejandro Sirit",
  url: AUTHOR_URL,
};

export function camposLibro(obra: {
  title: string;
  slug: string;
  isbnPrint?: string;
  asinEbook?: string;
}) {
  const sameAs = amazonDeObra(obra);
  return {
    name: obra.title,
    author: PERSONA_AUTOR,
    inLanguage: "es" as const,
    url: canonicalUrl(`/obras/${obra.slug}`),
    ...(obra.isbnPrint ? { isbn: obra.isbnPrint } : {}),
    ...(sameAs ? { sameAs } : {}),
  };
}

export type OgType = "website" | "article" | "book";

/**
 * `website` en la portada y en las secciones; `article` en el estudio,
 * el versículo, el tratado y la lección; `book` en la ficha de una obra.
 */
export function ogTypeDe(path: string): OgType {
  const clean = (path.split(/[?#]/)[0] || "/").replace(/\/+$/, "") || "/";
  if (clean === "/efata" || /^\/obras\/[^/]+$/.test(clean)) return "book";
  if (
    /^\/estudios\/[^/]+/.test(clean) ||
    /^\/tratados\/[^/]+$/.test(clean) ||
    /^\/versiculos\/[^/]+$/.test(clean) ||
    /^\/versiculo\/[^/]+$/.test(clean) ||
    /^\/articulos\/[^/]+$/.test(clean) ||
    /^\/preguntas\/[^/]+$/.test(clean) ||
    /^\/curso\/dia-\d+$/.test(clean) ||
    clean === "/gratis"
  ) {
    return "article";
  }
  return "website";
}

export function pageHead({
  path,
  title,
  description,
  detalle,
  image,
  imageWidth,
  imageHeight,
  index = true,
  exact = false,
  canonical,
  robots,
}: {
  path: string;
  title?: string;
  description?: string;
  detalle?: string;
  image?: string;
  /** Medidas de `image`: con ellas la ficha propia gana a la del sitio. */
  imageWidth?: number;
  imageHeight?: number;
  /** false: la ficha se puede leer, pero no entra en el índice. */
  index?: boolean;
  /** true: usa `description` tal cual, sin recortar frases. */
  exact?: boolean;
  /** Ruta canónica distinta de `path`. `/gratis` declara el día 1. */
  canonical?: string;
  /**
   * Sustituye el robots por omisión. La puerta del curso usa
   * `noindex, follow`: no se indexa, y se siguen los enlaces.
   */
  robots?: string;
}) {
  const url = canonical ? canonicalUrl(canonical) : canonicalUrl(path);
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : canonicalUrl(image)
    : undefined;
  const desc = description
    ? exact
      ? norm(description)
      : metaDescription(description, detalle ?? "")
    : "";
  const robotsContent = robots ?? (index ? undefined : "noindex");
  return {
    meta: [
      ...(title ? [{ title }] : []),
      ...(desc ? [{ name: "description" as const, content: desc }] : []),
      ...(robotsContent ? [{ name: "robots" as const, content: robotsContent }] : []),
      { property: "og:type" as const, content: ogTypeDe(path) },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      ...(title
        ? [
            { property: "og:title" as const, content: title },
            { name: "twitter:title" as const, content: title },
          ]
        : []),
      ...(desc
        ? [
            { property: "og:description" as const, content: desc },
            { name: "twitter:description" as const, content: desc },
          ]
        : []),
      ...(imageUrl
        ? [
            { property: "og:image" as const, content: imageUrl },
            { name: "twitter:image" as const, content: imageUrl },
            ...(imageWidth && imageHeight
              ? [
                  { property: "og:image:width" as const, content: String(imageWidth) },
                  { property: "og:image:height" as const, content: String(imageHeight) },
                ]
              : []),
          ]
        : []),
    ],
    links: [{ rel: "canonical" as const, href: url }],
  };
}
