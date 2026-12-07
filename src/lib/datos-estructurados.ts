import { SITE_NAME, SITE_ORIGIN, canonicalUrl } from "@/lib/seo";

export type EnlaceLd = { name: string; path: string };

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
