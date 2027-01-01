import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import {
  COVER_URL,
  CURSO_DIA_1,
  EPISODIOS,
  FEED_URL,
  descripcionEpisodio,
  duracionItunes,
  episodiosPorFecha,
  pubDateRfc2822,
  renderPodcastRss,
  xmlEscape,
} from "./podcast-feed.ts";

test("el XML está bien formado y cumple el contrato del feed", () => {
  const xml = renderPodcastRss();
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /xmlns:itunes="http:\/\/www\.itunes\.com\/dtds\/podcast-1\.0\.dtd"/);
  assert.match(xml, /xmlns:atom="http:\/\/www\.w3\.org\/2005\/Atom"/);
  assert.match(xml, /xmlns:content="http:\/\/purl\.org\/rss\/1\.0\/modules\/content\/"/);
  assert.match(
    xml,
    /<atom:link href="https:\/\/www\.cieloefata\.com\/podcast\.xml" rel="self" type="application\/rss\+xml" \/>/,
  );
  assert.match(xml, /<language>es<\/language>/);
  assert.match(xml, /<copyright>© 2026 Alejandro Sirit\. Todos los derechos reservados\.<\/copyright>/);
  assert.match(xml, /<itunes:author>Dr\. Alejandro Sirit<\/itunes:author>/);
  assert.match(xml, /<itunes:explicit>false<\/itunes:explicit>/);
  assert.match(xml, /<itunes:type>episodic<\/itunes:type>/);
  assert.match(
    xml,
    /<itunes:category text="Religion &amp; Spirituality">\s*<itunes:category text="Christianity" \/>\s*<\/itunes:category>/,
  );
  assert.match(xml, /<itunes:name>Alejandro Sirit<\/itunes:name>/);
  assert.match(xml, /<itunes:email>info@xtrametrik\.com<\/itunes:email>/);
  assert.match(xml, new RegExp(`<itunes:image href="${COVER_URL}" />`));
  assert.match(xml, new RegExp(`<url>${COVER_URL}</url>`));

  const items = xml.split("<item>").slice(1);
  assert.equal(items.length, EPISODIOS.length);
  assert.equal(items.length, 32);

  for (const ep of EPISODIOS) {
    assert.ok(xml.includes(`<title>${xmlEscape(ep.titulo)}</title>`), ep.titulo);
    assert.ok(xml.includes(xmlEscape(descripcionEpisodio(ep))), ep.id);
    assert.ok(xml.includes(CURSO_DIA_1));
    assert.ok(xml.includes(`<link>${xmlEscape(ep.enlace)}</link>`));
    assert.ok(xml.includes(`<guid isPermaLink="false">${xmlEscape(ep.id)}</guid>`));
    assert.ok(xml.includes(`<pubDate>${pubDateRfc2822(ep.publicado, ep.hora)}</pubDate>`));
    assert.ok(
      xml.includes(
        `<enclosure url="${ep.audio}" length="${ep.bytes}" type="${ep.mime}" />`,
      ),
      ep.audio,
    );
    assert.ok(xml.includes(`<itunes:duration>${duracionItunes(ep.segundos)}</itunes:duration>`));
  }

  assert.match(xml, /<itunes:episodeType>bonus<\/itunes:episodeType>/);
  assert.equal(xml.includes("curso/dia-2"), false);
  assert.equal(xml.includes("curso/dia-30"), false);
  assert.equal(xml.includes("/optimizar-el-ego.m4a"), false);
  assert.equal(xml.includes("versiculitis"), false);
  assert.equal(xml.includes("Se entra por el oído"), false);

  const suelto = xml.replace(/&(?:amp|lt|gt|quot|apos);/g, "");
  assert.equal(suelto.includes("&"), false);
  assert.equal(suelto.includes("<"), true);

  const primero = episodiosPorFecha()[0];
  assert.equal(primero.titulo, "La trampa de decretar en Año Nuevo");
  assert.match(xml, new RegExp(`<item>\\s*<title>${xmlEscape(primero.titulo)}</title>`));
  assert.equal(xml.includes("Muestra. La puerta del sabio"), true);
  assert.equal(xml.includes("la-trampa-de-decretar-en-ano-nuevo"), true);
  assert.equal(xml.includes("gracia-barata-o-santidad-innegociable"), true);
  assert.equal(xml.includes("job-dilema-de-la-restitucion"), true);
  assert.equal(xml.includes("job-behemot-y-leviatan"), true);
  assert.equal(xml.includes("job-prologo-celestial"), true);
  assert.equal(xml.includes("job-yo-se-que-mi-redentor-vive"), true);
  assert.equal(xml.includes("job-cuando-dios-no-da-explicaciones"), true);
  assert.equal(xml.includes("job-soberania-o-crisol"), true);
  assert.equal(xml.includes("las-fronteras-del-canon"), true);
  assert.equal(xml.includes("daniel-enoc-y-el-hijo-del-hombre"), true);
  assert.equal(xml.includes("por-que-se-excluyeron-los-libros-apocrifos"), true);
  assert.equal(xml.includes("las-setenta-semanas-de-daniel-a-debate"), true);
  assert.equal(xml.includes("mapa-teologico-de-las-epistolas-paulinas"), true);
  assert.equal(xml.includes("te-quieren-o-solo-te-necesitan"), true);
  assert.equal(xml.includes("confias-en-el-texto-que-tienes"), true);
  assert.equal(xml.includes("traducciones-new-age-que-diluyen-la-teologia"), true);
  assert.equal(xml.includes("predicar-el-texto-o-cuidar-el-cristal"), true);
  assert.equal(xml.includes("dios-no-es-dios-de-confusion"), true);

  const parsed = spawnSync(
    "python3",
    [
      "-c",
      "import sys, xml.etree.ElementTree as ET; ET.parse(sys.stdin); print('ok')",
    ],
    { input: xml, encoding: "utf8" },
  );
  assert.equal(parsed.status, 0, parsed.stderr);
  assert.match(parsed.stdout, /ok/);
});

test("las fechas RFC 2822 caen en el día de Caracas", () => {
  assert.equal(pubDateRfc2822("2026-12-07", 11), "Mon, 07 Dec 2026 11:00:00 -0400");
  assert.equal(pubDateRfc2822("2026-12-17", 12), "Thu, 17 Dec 2026 12:00:00 -0400");
  assert.equal(pubDateRfc2822("2026-12-29", 8), "Tue, 29 Dec 2026 08:00:00 -0400");
  assert.equal(pubDateRfc2822("2027-01-01", 8), "Fri, 01 Jan 2027 08:00:00 -0400");
  assert.equal(duracionItunes(4332), "01:12:12");
  assert.equal(duracionItunes(640), "00:10:40");
  assert.equal(duracionItunes(1075), "00:17:55");
  assert.equal(duracionItunes(1364), "00:22:44");
});

test("el feed se anuncia a sí mismo", () => {
  assert.equal(FEED_URL, "https://www.cieloefata.com/podcast.xml");
});
