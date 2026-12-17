import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { indicePorPasaje } from "./pasajes.ts";
import { DESCRIPCION_VERSICULOS, VERSICULOS_CONTEXTO, faqJsonLd } from "./versiculos-contexto.ts";
import { tratados } from "./tratados.ts";

const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const vercel = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url), "utf8"));

test("cada versículo: título, descripción 120–160, OG, sitemap, tratado y redirección", () => {
  const titulos = new Set<string>();
  for (const v of VERSICULOS_CONTEXTO) {
    assert.ok(v.titulo.startsWith(`¿Qué significa ${v.ref}?`), v.slug);
    if (v.seoTitle) {
      assert.ok(v.seoTitle.length >= 50 && v.seoTitle.length <= 60, `${v.slug} ${v.seoTitle.length}`);
      assert.ok(v.seoTitle.endsWith("| Cielo Efata"), v.slug);
    }
    if (v.slug === "filipenses-4-13") {
      assert.match(v.titulo, /Contentarse en Cristo$/);
      assert.match(v.seoTitle ?? "", /contentarse en Cristo/);
      assert.match(v.description, /contentarse/);
      assert.match(v.description, /preso/);
      assert.equal(v.description.startsWith("«"), false);
      assert.ok(v.description.length >= 140 && v.description.length <= 155, String(v.description.length));
    }
    if (v.slug === "jeremias-29-11") {
      assert.match(v.seoTitle ?? "", /desterrados/);
      assert.match(v.description, /setenta años/);
      assert.match(v.description, /deportados/);
      assert.ok(v.description.length >= 140 && v.description.length <= 155, String(v.description.length));
    }
    assert.ok(!titulos.has(v.titulo));
    titulos.add(v.titulo);
    assert.ok(v.description.length >= 120 && v.description.length <= 160, `${v.slug} ${v.description.length}`);
    assert.ok(existsSync(new URL(`../../public${v.og}`, import.meta.url)), v.og);
    assert.ok(sitemap.includes(`https://www.cieloefata.com/versiculos/${v.slug}</loc>`), v.slug);
    assert.ok(!sitemap.includes(`https://www.cieloefata.com/preguntas/${v.slug}</loc>`), v.slug);
    assert.ok(tratados.some((t) => t.slug === v.tratado.slug && t.pack), v.tratado.slug);
    assert.ok(
      vercel.redirects.some((r: { source: string; destination: string }) => r.source === `/preguntas/${v.slug}` && r.destination === `/versiculos/${v.slug}`),
    );
    assert.equal(v.verdad.palabras.every((p) => /^[HG]\d+$/.test(p.strong) && p.prosa.includes(p.strong)), true);
    assert.ok(v.texto && v.parrafo.versos.some((x) => x.t === v.texto), "el versículo está en su párrafo");
    const propia = [...v.explicacion, ...v.reflexion].join(" ");
    assert.ok(propia.length > 280, `${v.slug} ${propia.length}`);
    assert.equal(propia.includes("«"), false, v.slug);
    assert.equal(propia.includes("»"), false, v.slug);
    assert.ok(v.faq.some((f) => f.q.startsWith("¿Cuál es la explicación")));
    assert.ok(v.faq.some((f) => f.q.startsWith("¿Qué reflexión")));
    assert.ok(v.relacionados.some((r) => r.href === "/obras/norma-normans-non-normata"));
    const faq = faqJsonLd(v);
    assert.equal(faq["@type"], "FAQPage");
    assert.equal(faq.mainEntity.length, v.faq.length);
  }
  assert.ok(sitemap.includes("https://www.cieloefata.com/versiculos</loc>"));
  assert.ok(DESCRIPCION_VERSICULOS.length >= 120 && DESCRIPCION_VERSICULOS.length <= 160);
  const mapa = indicePorPasaje();
  for (const [libro, href] of [
    ["Jeremías", "/versiculos/jeremias-29-11"],
    ["Filipenses", "/versiculos/filipenses-4-13"],
  ] as const) {
    const piezas = mapa.get(libro) ?? [];
    assert.ok(piezas.some((p) => p.href === href), libro);
    assert.equal(piezas.some((p) => p.href.startsWith("/preguntas/")), false, libro);
  }
});
