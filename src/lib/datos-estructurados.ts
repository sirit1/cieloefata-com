import { SITE_NAME, SITE_ORIGIN, canonicalUrl } from "@/lib/seo";

export type EnlaceLd = { name: string; path: string };

/** Portada, sección y, si la hay, la página actual. */
export function migaCasa(seccion: EnlaceLd, hoja?: EnlaceLd): EnlaceLd[] {
  return [{ name: "Cielo Efata", path: "/" }, seccion, ...(hoja ? [hoja] : [])];
}

export type PreguntaLd = { q: string; a: string };

/** FAQPage: las mismas preguntas y respuestas que la página muestra. */
export function faqLd(preguntas: readonly PreguntaLd[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage" as const,
    mainEntity: preguntas.map((f) => ({
      "@type": "Question" as const,
      name: f.q,
      acceptedAnswer: { "@type": "Answer" as const, text: f.a },
    })),
  };
}

/** Miga: la portada y la sección. El host es el canónico www. */
export function breadcrumbLd(items: EnlaceLd[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

/** Página de colección con la lista de lo que esa página enlaza. */
export function coleccionLd({
  name,
  path,
  description,
  items,
}: {
  name: string;
  path: string;
  description: string;
  items: EnlaceLd[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: canonicalUrl(path),
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: canonicalUrl(item.path),
      })),
    },
  };
}
