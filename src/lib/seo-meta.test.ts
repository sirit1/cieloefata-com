import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { test } from "node:test";
import { CORPUS } from "./content.ts";
import { PARACLITO } from "./paraclito.ts";
import { DESCRIPCION_ARTICULOS, articulos } from "./articulos.ts";
import { CRISOL_ORIGEN } from "./crisol.ts";
import { CUADERNO_VACIO } from "./copy-nivel.ts";
import { SELLO } from "./identidad.ts";
import { ESCRITURA } from "./pilar.ts";
import { fichas, obras, obrasDesdeAula, qrRevelatioPath, urlRevelatioLibro } from "./content.ts";
import { studies } from "./studies.ts";
import { tipoDe } from "./clasificacion.ts";
import { entradaTratado, tratados, tratadosPublicados } from "./tratados.ts";
import { parrafosDe } from "./libros/cargar.ts";
import { fechasArticulo } from "./calendario.ts";
import { ESTUDIOS_DRIVE, TRATADOS_DRIVE, estudioTienePack } from "./catalogo.ts";
import { breadcrumbLd, coleccionLd } from "./datos-estructurados.ts";
import { enlacesEstudios } from "./listados.ts";
import { fichaDia, ROBOTS_PUERTA } from "./curso/ficha.ts";
import { VERSICULOS } from "./versiculos.ts";
import { VERSICULOS_CONTEXTO } from "./versiculos-contexto.ts";
import {
  PERSONA_AUTOR,
  SITE_NAME,
  SITE_ORIGIN,
  SITE_TITLE,
  amazonDeObra,
  camposLibro,
  canonicalUrl,
  descripcionEstudio,
  destinoSinCita,
  llegadaDeHash,
  metaDescription,
  ogTypeDe,
  pageHead,
  tituloEstudio,
  tituloSeccion,
  tituloTratado,
} from "./seo.ts";

const secciones: Array<[string, string, string, string?]> = [
  ["/", SITE_TITLE, "Escuela de estudio bíblico de Alejandro Sirit: leer el capítulo entero, estudiarlo con el método V.E.R.D.A.D. y obedecer lo que Dios dice."],
  ["/canon", tituloSeccion("Canon"), "Sesenta y seis libros. Siete secciones recorren el canon. La ley, los profetas y los salmos hablan de Cristo.", ESCRITURA.body[0]],
  ["/metodo", tituloSeccion("Cómo leer"), "El Método V.E.R.D.A.D.: Ver, Entorno, Revelación, Doctrina, Argumento y Decisión. El texto manda; el comentario se sienta atrás."],
  ["/estudios", tituloSeccion("Estudios"), "Estudios bíblicos: un pasaje completo, leído con el método V.E.R.D.A.D., hasta un paso concreto de obediencia.", "Cada estudio recorre un pasaje completo con el método V.E.R.D.A.D. —Ver, Entorno, Revelación, Doctrina, Argumento y Decisión—. Primero leemos el capítulo entero; después lo estudiamos juntos hasta llegar a un paso concreto de obediencia, que conviene compartir con alguien de confianza."],
  ["/tratados", tituloSeccion("Tratados"), "Tratados bíblicos: versículos muy citados, leídos otra vez dentro del capítulo que los sostiene.", "Cada tratado toma un versículo muy citado, y a menudo citado fuera de lugar, y lo devuelve al capítulo donde Dios lo puso. Primero leemos el pasaje completo; después dejamos que el texto hable antes que nosotros. Cada mes destacamos uno."],
  ["/obras", tituloSeccion("Los libros"), "Orden de lectura de los libros de Alejandro Sirit, publicados por Editorial Cielo Efata. Éfata abre el camino, y El Siervo, no tú, le sigue.", CORPUS.gate],
  ["/sello", tituloSeccion("El sello"), "Post tenebras lux: después de las tinieblas, la luz. El sello de Cielo Efata confiesa al León de Judá, al Cordero inmolado y al Espíritu que da luz.", SELLO.gate],
  ["/palabra", tituloSeccion("Palabra"), "Una raíz hebrea o griega, tres pasajes. El léxico no predica: el pasaje predica.", "La misma raíz, hebrea o griega, se lee en tres lugares del canon para no quedarnos con el diccionario. El léxico no predica: el pasaje predica. El que se lleva solo la glosa se lleva un ídolo pequeño, porque una palabra sin capítulo es versiculitis con Strong."],
  ["/cuaderno", tituloSeccion("Cuaderno"), "Sed hacedores. Aquí escribes lo que el texto afirma, un paso concreto de obediencia y con quién lo compartirás.", CUADERNO_VACIO],
  ["/crisol", tituloSeccion("C.R.I.S.O.L."), "C.R.I.S.O.L.: seis preguntas para cerrar un estudio con una obediencia que sale del texto. Oír y no hacer no es un retraso inocente.", `${CRISOL_ORIGEN.subtitulo} ${CRISOL_ORIGEN.quien}`],
  ["/guias", tituloSeccion("Guías"), "Guías prácticas: cómo usar la concordancia Strong, cómo leer un pasaje, cómo pasar del texto a la conversación y cómo responder una pregunta difícil."],
  ["/sostener", tituloSeccion("Sostener"), "Cielo Efata no cobra por leer la Biblia. Las ofrendas sostienen los estudios, los libros y su impresión. WhatsApp +58 424 167 4909."],
  ["/buscar", tituloSeccion("Buscar"), "Busca por pasaje o por tema en los estudios bíblicos, los tratados y las respuestas a versículos sacados de contexto en Cielo Efata.", "Busca entre los estudios, los tratados y las respuestas a versículos sacados de contexto. Escribe un pasaje —por ejemplo, Filipenses 4:13 o Isaías 53— o un tema."],
  ["/camino", tituloSeccion("El camino"), "Conocer a Dios, convicción de pecado, arrepentimiento, bautismo, conversión y firmeza. Cada paso se lee en su capítulo entero, con su estudio cuando lo hay."],
  ["/nosotros", tituloSeccion("Nosotros"), "Alejandro Sirit dirige Editorial Cielo Efata, una escuela de lectura de la Escritura entera. Escríbenos por WhatsApp al +58 424 167 4909."],
  ["/objeciones", tituloSeccion("Objeciones"), "Versículos que se citan solos —Filipenses 4:13, Jeremías 29:11 y los demás— leídos otra vez dentro de su capítulo en los tratados de Cielo Efata."],
];

test("títulos únicos y descripciones de 120 a 160", async () => {
  const titles = new Map<string, string>();
  const fails: string[] = [];
  function note(label: string, title: string, desc: string) {
    const prev = titles.get(title);
    if (prev) fails.push(`título repetido «${title}» en ${prev} y ${label}`);
    titles.set(title, label);
    if (desc.length < 120 || desc.length > 160 || !/[.!?]$/.test(desc)) {
      fails.push(`${label} ${desc.length}: ${desc}`);
    }
  }
  for (const [path, title, raw, detalle] of secciones) note(path, title, metaDescription(raw, detalle ?? ""));
  for (const obra of obras) {
    note(`/obras/${obra.slug}`, obra.seoTitle, obra.seoDescription);
  }
  for (const obra of fichas) {
    note(`/obras/${obra.slug}`, obra.seoTitle, obra.seoDescription);
  }
  note(`/obras/${PARACLITO.slug}`, PARACLITO.seoTitle, PARACLITO.seoDescription);
  note("/articulos", tituloSeccion("Artículos"), DESCRIPCION_ARTICULOS);
  for (const a of articulos) note(`/articulos/${a.slug}`, a.seoTitle, a.seoDescription);
  for (const study of studies) {
    note(`/estudios/${study.slug}`, tituloEstudio(study), descripcionEstudio(study));
  }
  for (const t of tratadosPublicados()) {
    const cuerpo = await parrafosDe(t.slug);
    note(`/tratados/${t.slug}`, tituloTratado(t.title, tipoDe(t.slug, "tratado")), metaDescription(t.blurb, entradaTratado(cuerpo)));
  }
  assert.deepEqual(fails, []);
});

test("solo los libros sin edición publicada en Amazon quedan sin ficha", () => {
  // Comprobado en amazon.com el 10-11-2026: los nueve libros de la serie ya tienen ebook Kindle.
  const sin = obras.filter((o) => !amazonDeObra(o)).map((o) => o.slug);
  assert.deepEqual(sin, []);
  for (const o of obras) assert.equal(Boolean(o.sinAmazon), !amazonDeObra(o), o.slug);
});

test("ASIN e ISBN de imprenta coinciden con las fichas publicadas en Amazon", () => {
  const fichas = obras
    .filter((o) => o.asinEbook || o.asinPrint || o.isbnPrint)
    .map((o) => [o.slug, o.asinEbook, o.asinPrint, o.isbnPrint]);
  assert.deepEqual(fichas, [
    ["portico-a-la-escritura", "B0HNF8WNRL", "B0HPQDXBJQ", "9798166069375"],
    ["efata", "B0HJ15ZXL3", "B0HKSRS7TZ", "9798172426322"],
    ["el-siervo-no-tu", "B0HKQGBYV4", "B0HNF76VN9", "9798163214488"],
    ["bastate-mi-gracia", "B0HKQHNRBC", "B0HN7MTCZ1", "9798162809135"],
    ["cuando-el-cielo-se-cae", "B0HN5YD6LP", "B0HNFLF2QD", "9798163215638"],
    ["el-altar-del-espejo", "B0HJ6B33V3", "B0HKSZ6B9T", "9798176414967"],
    ["de-una-misma-boca", "B0HNFG6H93", "B0HQ3XKT1W", "9798167133792"],
    ["diakrisis", "B0HN6G4NG4", "B0HN6BFCF2", "9798162796060"],
    ["nunca-tocaras-mi-fe", "B0HQ2KBG8T", "B0HR2K65V2", "9798141303906"],
  ]);
  for (const o of obras.filter((x) => x.isbnPrint)) assert.equal(camposLibro(o).isbn, o.isbnPrint, o.slug);
  for (const o of obras) {
    const libro = camposLibro(o);
    assert.equal("isbn" in libro, true, o.slug);
    assert.equal("sameAs" in libro, true, o.slug);
  }
  // Ediciones viejas o dadas de baja que no deben volver al catálogo.
  const fuente = readFileSync(new URL("./content.ts", import.meta.url), "utf8");
  for (const viejo of ["B0GPF3NHQT", "B0GYFR8YDQ", "B0GYKQWP4R", "B0GX2YGRBL", "9798176466690", "B0HKT237N1"]) {
    assert.equal(fuente.includes(viejo), false, viejo);
  }
});

test("las fichas fuera del orden conservan el ASIN de Amazon y no renumeran los nueve", () => {
  assert.equal(obras.length, 9);
  assert.deepEqual(
    fichas.map((o) => [o.slug, o.asinEbook, o.asinPrint ?? "", o.isbnPrint ?? "", o.numeroSerieAmazon ?? 0]),
    [
      ["norma-normans-non-normata", "B0HPPTSKCN", "B0HPQF8W68", "9798166300706", 10],
      ["callar-para-ganar", "B0HQ3331LP", "", "", 12],
      ["el-mundo-pregunta-dios-responde", "B0HPS6B63Z", "B0HQ29MJS6", "9798167125032", 0],
    ],
  );
  const callar = fichas.find((o) => o.slug === "callar-para-ganar");
  assert.equal(callar?.asinPrint, undefined);
  assert.equal(callar?.isbnPrint, undefined);
  assert.equal(callar?.subtitulo, "El silencio del Siervo no es tu marca");
  assert.match(callar?.line ?? "", /Isaías 53/);
  assert.equal((callar?.line ?? "").includes("Oratoria"), false);
  const mundo = fichas.find((o) => o.slug === "el-mundo-pregunta-dios-responde");
  assert.equal(mundo?.numeroSerieAmazon, undefined);
  assert.equal(mundo?.subtitulo, "");
  assert.match(mundo?.line ?? "", /mansedumbre y reverencia/);
  const vercel = readFileSync(new URL("../../vercel.json", import.meta.url), "utf8");
  assert.equal(vercel.includes("/obras/callar-para-ganar"), false);
});

function robotsDe(head: ReturnType<typeof pageHead>) {
  const tag = head.meta.find((m) => "name" in m && m.name === "robots");
  return tag && "content" in tag ? tag.content : undefined;
}

test("el pack se indexa; la clase sin carpeta no", () => {
  const abierta = pageHead({ path: "/estudios/filipenses-2", index: estudioTienePack("filipenses-2") });
  assert.equal(robotsDe(abierta), undefined);
  assert.equal(abierta.links[0]?.href, `${SITE_ORIGIN}/estudios/filipenses-2`);
  const suelta = pageHead({ path: "/estudios/romanos-1", index: estudioTienePack("romanos-1") });
  assert.equal(robotsDe(suelta), "noindex");
  assert.equal(suelta.links[0]?.href, `${SITE_ORIGIN}/estudios/romanos-1`);
});

test("el sitemap lista solo el pack validado y fecha lo que tiene fecha real", () => {
  const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  const bloques = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
    const cuerpo = m[1] ?? "";
    return {
      loc: cuerpo.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "",
      lastmod: cuerpo.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    };
  });
  const locs = new Set(bloques.map((b) => b.loc));

  for (const slug of ESTUDIOS_DRIVE) {
    const study = studies.find((s) => s.slug === slug);
    assert.ok(study, slug);
    const loc = `${SITE_ORIGIN}/estudios/${slug}`;
    const bloque = bloques.find((b) => b.loc === loc);
    assert.ok(bloque, loc);
    assert.equal(
      bloque.lastmod,
      fechasArticulo({ clase: "estudio", slug, pack: true }).modified,
    );
  }
  for (const slug of TRATADOS_DRIVE) {
    const t = tratados.find((row) => row.slug === slug);
    assert.ok(t, slug);
    const loc = `${SITE_ORIGIN}/tratados/${slug}`;
    const bloque = bloques.find((b) => b.loc === loc);
    assert.ok(bloque, loc);
    assert.equal(
      bloque.lastmod,
      fechasArticulo({ clase: "tratado", slug, pack: true, n: t.n }).modified,
    );
  }
  const fechaSitemap = "2026-12-17";
  for (const obra of [...obras, ...fichas]) {
    const loc = `${SITE_ORIGIN}/obras/${obra.slug}`;
    const bloque = bloques.find((b) => b.loc === loc);
    assert.ok(bloque, loc);
    assert.equal(bloque.lastmod, fechaSitemap);
  }

  const paraclito = bloques.find((b) => b.loc === `${SITE_ORIGIN}/obras/el-paraclito-eterno`);
  assert.ok(paraclito);
  assert.equal(paraclito.lastmod, fechaSitemap);
  const trinidad = bloques.find((b) => b.loc === `${SITE_ORIGIN}/estudios/un-solo-dios-tres-personas`);
  assert.ok(trinidad);
  assert.equal(trinidad.lastmod, fechaSitemap);
  assert.equal(locs.has(`${SITE_ORIGIN}/estudios/romanos-1`), false);
  assert.equal(locs.has(`${SITE_ORIGIN}/estudios/filipenses-2`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/isaias-53`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/no-juzgueis`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/este-mismo-jesus`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/el-yugo-desigual-en-esta-era`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/la-crianza-de-los-hijos-en-estos-tiempos-de-redes-sociales`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/el-saqueo-perpetuo-de-la-escritura`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/tratados/juan-1`), false);
  assert.equal(locs.has(`${SITE_ORIGIN}/`), true);
  assert.equal(ESTUDIOS_DRIVE.length, 13);
  assert.equal(TRATADOS_DRIVE.length, 14);
  assert.equal(tratados.length, 19);
  // Solo las excepciones aprobadas se publican sin pack.
  assert.deepEqual(tratados.filter((t) => t.soloEs).map((t) => t.slug), [
    "este-mismo-jesus",
    "no-juzgueis",
    "el-yugo-desigual-en-esta-era",
    "la-crianza-de-los-hijos-en-estos-tiempos-de-redes-sociales",
    "el-saqueo-perpetuo-de-la-escritura",
  ]);
  assert.ok(locs.has(`${SITE_ORIGIN}/articulos`));
  for (const a of articulos) {
    const bloque = bloques.find((b) => b.loc === `${SITE_ORIGIN}/articulos/${a.slug}`);
    assert.ok(bloque, a.slug);
    assert.equal(bloque.lastmod, a.published);
  }
  assert.equal(locs.has(`${SITE_ORIGIN}/gratis`), false);
  assert.equal(locs.has(`${SITE_ORIGIN}/curso`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/curso/dia-1`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/autor`), true);
  for (let n = 2; n <= 30; n++) {
    assert.equal(locs.has(`${SITE_ORIGIN}/curso/dia-${n}`), false, `dia-${n}`);
  }
  assert.equal(
    bloques.find((b) => b.loc === `${SITE_ORIGIN}/curso`)?.lastmod,
    "2026-11-04",
  );
  assert.equal(
    bloques.find((b) => b.loc === `${SITE_ORIGIN}/curso/dia-1`)?.lastmod,
    fechaSitemap,
  );
  assert.equal(
    bloques.find((b) => b.loc === `${SITE_ORIGIN}/autor`)?.lastmod,
    fechaSitemap,
  );
  assert.equal(
    bloques.every((b) => /^\d{4}-\d{2}-\d{2}$/.test(b.lastmod ?? "")),
    true,
  );
});

function metaDe(head: ReturnType<typeof pageHead>, name: string) {
  const tag = head.meta.find((m) => "name" in m && m.name === name);
  return tag && "content" in tag ? tag.content : undefined;
}

function propDe(head: ReturnType<typeof pageHead>, property: string) {
  const tag = head.meta.find((m) => "property" in m && m.property === property);
  return tag && "content" in tag ? tag.content : undefined;
}

test("cada libro tiene title, description y subtítulo SEO, y el Book conserva el nombre llano", () => {
  assert.equal(obras.length, 9);
  for (const obra of obras) {
    assert.ok(obra.seoTitle.includes(obra.title) || obra.slug === "bastate-mi-gracia");
    assert.ok(obra.subtitulo.length > 0);
    assert.notEqual(obra.seoTitle, obra.title);
    assert.equal(obra.seoTitle.includes("Dr."), false);
    const head = pageHead({
      path: `/obras/${obra.slug}`,
      title: obra.seoTitle,
      description: obra.seoDescription,
      exact: true,
    });
    const titleTag = head.meta.find((m) => "title" in m && !("property" in m) && !("name" in m));
    assert.equal(titleTag && "title" in titleTag ? titleTag.title : undefined, obra.seoTitle);
    assert.equal(metaDe(head, "description"), obra.seoDescription);
    assert.equal(propDe(head, "og:title"), obra.seoTitle);
    assert.equal(propDe(head, "og:description"), obra.seoDescription);
    assert.equal(metaDe(head, "twitter:title"), obra.seoTitle);
    assert.equal(metaDe(head, "twitter:description"), obra.seoDescription);
    assert.equal(head.links.length, 1);
    assert.equal(head.links[0]?.href, `${SITE_ORIGIN}/obras/${obra.slug}`);
    const libro = camposLibro(obra);
    assert.equal(libro.name, obra.title);
    assert.equal(libro.author.name, "Alejandro Sirit");
    assert.equal(libro.author.name.startsWith("Dr."), false);
  }
  assert.equal(obras.find((o) => o.slug === "bastate-mi-gracia")?.title, "Bástate");
  assert.match(obras.find((o) => o.slug === "bastate-mi-gracia")!.seoTitle, /Bástate mi gracia/);
});

test("el aula cierra con las obras pedidas, sin mezclar el estudio y el tratado de Isaías 53", () => {
  const slugs = (kind: "estudio" | "tratado", slug: string) =>
    obrasDesdeAula(kind, slug).map((o) => o.slug);
  assert.deepEqual(slugs("estudio", "marcos-7"), ["efata"]);
  assert.deepEqual(slugs("tratado", "el-texto-manda"), ["efata"]);
  assert.deepEqual(slugs("tratado", "isaias-53"), ["el-siervo-no-tu"]);
  assert.deepEqual(slugs("estudio", "teologia-de-la-cruz"), ["el-siervo-no-tu"]);
  assert.deepEqual(slugs("estudio", "isaias-53"), []);
  assert.deepEqual(slugs("estudio", "2-corintios-12"), ["bastate-mi-gracia"]);
  assert.deepEqual(slugs("tratado", "todo-lo-puedo"), ["bastate-mi-gracia"]);
  assert.deepEqual(slugs("tratado", "la-muerte-y-la-vida"), ["cuando-el-cielo-se-cae"]);
  assert.deepEqual(slugs("tratado", "para-bien"), ["cuando-el-cielo-se-cae"]);
  assert.deepEqual(slugs("estudio", "santiago-1"), [
    "el-altar-del-espejo",
    "de-una-misma-boca",
  ]);
  assert.deepEqual(slugs("estudio", "galatas-5"), []);
  assert.deepEqual(slugs("tratado", "el-crisol-de-lo-oido"), ["el-altar-del-espejo"]);
});

test("el JSON-LD habla solo de Cielo Efata y de Alejandro Sirit, sin RevelatiO", () => {
  const fuente = readFileSync(new URL("../components/json-ld.tsx", import.meta.url), "utf8");
  assert.equal(/revelatio/i.test(fuente), false);
  assert.equal(fuente.includes("subOrganization"), false);
  assert.equal(SITE_NAME, "Cielo Efata");
  assert.equal(PERSONA_AUTOR["@type"], "Person");
  assert.equal(PERSONA_AUTOR.name, "Alejandro Sirit");
  assert.equal(PERSONA_AUTOR.url, `${SITE_ORIGIN}/nosotros`);
  for (const obra of obras) {
    const libro = camposLibro(obra);
    assert.deepEqual(libro.author, PERSONA_AUTOR);
    assert.equal(JSON.stringify(libro).toLowerCase().includes("revelatio"), false);
  }
});

test("el artículo de Santiago 2 firma Alejandro Sirit, cita la RVR 1960 y enlaza el estudio de Santiago 1", () => {
  const a = articulos.find((x) => x.slug === "santiago-2-la-fe-que-obra");
  assert.ok(a);
  const texto = a.secciones.flatMap((s) => s.parrafos).join(" ");
  const palabras = [a.title, ...a.secciones.map((s) => s.titulo ?? ""), texto].join(" ").split(/\s+/).filter(Boolean).length;
  assert.ok(palabras >= 900 && palabras <= 1400, String(palabras));
  assert.match(texto, /la fe sin obras es muerta/);
  assert.match(DESCRIPCION_ARTICULOS, /Reina-Valera 1960/);
  assert.equal(/1909/.test(DESCRIPCION_ARTICULOS), false);
  assert.equal(/Dr\.|RevelatiO/i.test(texto), false);
  assert.ok(a.relacionados.some((r) => r.to === "/estudios/santiago-1"));
  assert.equal(a.relacionados.some((r) => r.to === "/obras/la-fe-no-basta"), false);
  assert.match(a.seoTitle, /Santiago 2/);
  assert.match(a.seoDescription, /fe sin obras es muerta/);
});

test("el artículo de Santiago 3 firma Alejandro Sirit, cita la RVR 1960 y enlaza De una misma boca", () => {
  const a = articulos.find((x) => x.slug === "santiago-3-de-una-misma-boca");
  assert.ok(a);
  const texto = a.secciones.flatMap((s) => s.parrafos).join(" ");
  const palabras = [a.title, ...a.secciones.map((s) => s.titulo ?? ""), texto].join(" ").split(/\s+/).filter(Boolean).length;
  assert.ok(palabras >= 1200 && palabras <= 1500, String(palabras));
  assert.match(texto, /De una misma boca proceden bendición y maldición/);
  assert.match(texto, /¿Acaso alguna fuente echa por una misma abertura agua dulce y amarga\?/);
  assert.match(texto, /¿puede acaso la higuera producir aceitunas, o la vid higos\?/);
  assert.match(DESCRIPCION_ARTICULOS, /Reina-Valera 1960/);
  assert.equal(/1909/.test(DESCRIPCION_ARTICULOS), false);
  assert.equal(/Dr\.|RevelatiO/i.test(texto), false);
  assert.ok(a.relacionados.some((r) => r.to === "/obras/de-una-misma-boca"));
  assert.ok(a.seoTitle.length < 60);
  assert.ok(a.seoDescription.length >= 120 && a.seoDescription.length <= 160);
});

test("las fichas enlazan su libro en RevelatiO con utm_campaign propia y su QR", () => {
  const slugs = obras.filter((o) => o.revelatio).map((o) => o.slug);
  assert.deepEqual(slugs, [
    "efata",
    "el-siervo-no-tu",
    "bastate-mi-gracia",
    "cuando-el-cielo-se-cae",
    "el-altar-del-espejo",
  ]);
  assert.equal(obras.some((o) => o.slug === "la-fe-no-basta"), false);
  assert.equal(obras.some((o) => o.revelatioSlug === "callar-para-ganar"), false);
  for (const obra of obras.filter((o) => o.revelatio)) {
    const slug = obra.revelatioSlug ?? obra.slug;
    const url = new URL(urlRevelatioLibro(slug));
    assert.equal(url.pathname, `/libros/${slug}`);
    assert.equal(url.searchParams.get("utm_campaign"), slug);
    const qr = new URL(`../../public${qrRevelatioPath(slug)}`, import.meta.url);
    assert.ok(readFileSync(qr, "utf8").includes("<svg"), slug);
  }
});

test("los estudios no atribuyen el texto bíblico a la RV 1909 ni al dominio público", () => {
  const dir = new URL("./libros/", import.meta.url);
  const hallazgos: string[] = [];
  for (const nombre of readdirSync(dir)) {
    if (!nombre.endsWith(".ts") || nombre === "cargar.ts") continue;
    const texto = readFileSync(new URL(nombre, dir), "utf8");
    if (/1909/.test(texto)) hallazgos.push(`${nombre}:1909`);
    if (/Reina-Valera[^.]{0,80}dominio público|dominio público[^.]{0,80}Reina-Valera/.test(texto)) {
      hallazgos.push(`${nombre}:dominio`);
    }
  }
  const colofon = readFileSync(new URL("./colofon.ts", import.meta.url), "utf8");
  if (/1909/.test(colofon)) hallazgos.push("colofon.ts:1909");
  assert.deepEqual(hallazgos, []);
});

test("el saqueo perpetuo conserva la Escritura marcada y los enlaces de Para oír", async () => {
  const { default: obra } = await import("./libros/v2/el-saqueo-perpetuo-de-la-escritura.ts");
  assert.equal(obra.slug, "el-saqueo-perpetuo-de-la-escritura");
  assert.equal(obra.portada, "/tratados-v2/el-saqueo-perpetuo-de-la-escritura/portada.jpg");
  assert.equal(obra.og, "/tratados-v2/el-saqueo-perpetuo-de-la-escritura/og.jpg");
  assert.equal(obra.html.includes('<i class="escriptura">'), true);
  assert.equal(obra.html.includes('<i class="escriptura dios">'), true);
  assert.equal((obra.html.match(/<i class="escriptura">/g) ?? []).length, 54);
  assert.equal((obra.html.match(/<i class="escriptura dios">/g) ?? []).length, 16);
  assert.equal(obra.html.includes("Utilizado con permiso"), false);
  assert.equal(obra.html.includes("Mapa teológico"), false);
  assert.equal(obra.html.includes("mapa-teologico"), false);
  assert.equal(obra.html.includes("Para oír"), true);
  const urls = [
    "https://revelatio.app/episodios/el-saqueo-perpetuo-de-la-escritura",
    "https://revelatio.app/episodios/autoayuda-o-saqueo-de-la-biblia",
    "https://revelatio.app/episodios/sola-scriptura-frente-al-esoterismo-moderno",
    "https://revelatio.app/episodios/la-exclusividad-de-cristo-como-unico-mediador",
    "https://revelatio.app/episodios/panico-profetico-versus-escatologia-biblica",
  ];
  let pos = -1;
  for (const url of urls) {
    const i = obra.html.indexOf(`href="${url}"`);
    assert.ok(i > pos, url);
    pos = i;
  }
  assert.equal(obra.html.includes("revelatio.app/episodios/"), true);
  assert.equal((obra.html.match(/revelatio\.app\/episodios\/[a-z0-9-]+/g) ?? []).filter((u, i, a) => a.indexOf(u) === i).length, 5);
});

test("ningún texto del sitio antepone «Dr.» al nombre de Alejandro Sirit", () => {
  const raiz = new URL("../../", import.meta.url);
  const hallazgos: string[] = [];
  function recorrer(dir: URL) {
    for (const nombre of readdirSync(dir)) {
      const url = new URL(nombre, dir);
      if (statSync(url).isDirectory()) {
        recorrer(new URL(`${nombre}/`, dir));
        continue;
      }
      if (!/\.(tsx?|xml|html|json|txt|webmanifest)$/.test(nombre) || nombre.endsWith(".test.ts")) continue;
      if (/Dr\.\s*(Alejandro|Sirit)|Dr\.%20|Dr\.\s*·/.test(readFileSync(url, "utf8"))) hallazgos.push(url.pathname);
    }
  }
  recorrer(new URL("src/", raiz));
  recorrer(new URL("public/", raiz));
  assert.deepEqual(hallazgos, []);
});

test("la ficha del estudio promete el pasaje y no pega el versículo", () => {
  const prioridad = new Map<string, string>([
    [
      "2-pedro-1",
      "Estudio de 2 Pedro 1:1–11: añadid a vuestra fe virtud, y la fe que no añade se vuelve estéril. Método V.E.R.D.A.D. Enlace al capítulo en RevelatiO.",
    ],
    [
      "2-corintios-12",
      "Estudio de 2 Corintios 12:1–10: la gracia basta y el aguijón permanece, para quien ruega que se quite. Método V.E.R.D.A.D. Enlace al capítulo en RevelatiO.",
    ],
  ]);
  for (const study of studies) {
    const desc = descripcionEstudio(study);
    const title = tituloEstudio(study);
    assert.ok(title.includes(study.title), title);
    assert.ok(title.endsWith(`| ${SITE_NAME}`), title);
    assert.ok(title.includes(study.ref), title);
    assert.match(desc, /^Estudio de /);
    assert.match(desc, /Método V\.E\.R\.D\.A\.D\. Enlace al capítulo en RevelatiO\.$/);
    assert.equal(desc.includes(study.passage.slice(0, 48)), false, study.slug);
    const head = pageHead({
      path: `/estudios/${study.slug}`,
      title,
      description: desc,
      exact: true,
    });
    assert.equal(metaDe(head, "description"), desc);
    const esperado = prioridad.get(study.slug);
    if (esperado) assert.equal(desc, esperado);
  }
  assert.throws(() => descripcionEstudio({ slug: "no-existe", ref: "Juan 1" }));
});

test("los listados llevan CollectionPage, ItemList y BreadcrumbList en www", () => {
  const estudios = coleccionLd({
    name: "Estudios bíblicos de Cielo Efata",
    path: "/estudios",
    description: "Estudios bíblicos.",
    items: enlacesEstudios(),
  });
  const pasajes = coleccionLd({
    name: "Pasajes de Cielo Efata",
    path: "/pasajes",
    description: "Pasajes.",
    items: [{ name: "Añadid a vuestra fe · 2 Pedro 1:1–11", path: "/estudios/2-pedro-1" }],
  });
  const obras = breadcrumbLd([
    { name: "Cielo Efata", path: "/" },
    { name: "Los libros de Cielo Efata", path: "/obras" },
  ]);
  for (const pagina of [estudios, pasajes]) {
    assert.equal(pagina["@type"], "CollectionPage");
    assert.equal(pagina.mainEntity["@type"], "ItemList");
    assert.equal(pagina.mainEntity.numberOfItems, pagina.mainEntity.itemListElement.length);
    assert.ok(pagina.mainEntity.itemListElement.length > 0);
    assert.equal(JSON.stringify(pagina).toLowerCase().includes("revelatio"), false);
    assert.ok(String(pagina.url).startsWith(`${SITE_ORIGIN}/`));
  }
  assert.ok(estudios.mainEntity.itemListElement.some((i) => i.url === `${SITE_ORIGIN}/estudios/2-pedro-1`));
  assert.ok(estudios.mainEntity.itemListElement.some((i) => i.url === `${SITE_ORIGIN}/estudios/2-corintios-12`));
  assert.equal(pasajes.mainEntity.itemListElement[0]?.url, `${SITE_ORIGIN}/estudios/2-pedro-1`);
  const rutas = [
    new URL("../routes/estudios/index.tsx", import.meta.url),
    new URL("../routes/obras/index.tsx", import.meta.url),
    new URL("../routes/pasajes.tsx", import.meta.url),
  ];
  for (const ruta of rutas) {
    const fuente = readFileSync(ruta, "utf8");
    assert.equal(fuente.includes("<BreadcrumbJsonLd"), true, ruta.pathname);
  }
  assert.equal(readFileSync(rutas[0], "utf8").includes("<ColeccionJsonLd"), true);
  assert.equal(readFileSync(rutas[2], "utf8").includes("<ColeccionJsonLd"), true);
  assert.equal(readFileSync(rutas[1], "utf8").includes("<CorpusJsonLd"), true);
  const migaEstudios = breadcrumbLd([
    { name: "Cielo Efata", path: "/" },
    { name: "Estudios bíblicos", path: "/estudios" },
  ]);
  const migaPasajes = breadcrumbLd([
    { name: "Cielo Efata", path: "/" },
    { name: "Pasajes", path: "/pasajes" },
  ]);
  for (const miga of [migaEstudios, migaPasajes, obras]) {
    assert.equal(miga["@type"], "BreadcrumbList");
    assert.equal(miga.itemListElement[0]?.item, `${SITE_ORIGIN}/`);
    assert.equal(miga.itemListElement[0]?.name, "Cielo Efata");
    assert.equal(JSON.stringify(miga).toLowerCase().includes("revelatio"), false);
  }
  assert.equal(migaEstudios.itemListElement[1]?.item, `${SITE_ORIGIN}/estudios`);
  assert.equal(obras.itemListElement[1]?.item, `${SITE_ORIGIN}/obras`);
  assert.equal(migaPasajes.itemListElement[1]?.item, `${SITE_ORIGIN}/pasajes`);
});

test("?cita= no es otra página: la canónica la ignora y el 301 la deja en el fragmento", () => {
  const sucia = "/estudios/1-corintios-12-14?cita=1%20Corintios%2012";
  assert.equal(canonicalUrl(sucia), `${SITE_ORIGIN}/estudios/1-corintios-12-14`);
  assert.equal(
    destinoSinCita("/estudios/1-corintios-12-14", "?cita=1%20Corintios%2012&otro=1"),
    "/estudios/1-corintios-12-14?otro=1#desde=1%20Corintios%2012",
  );
  assert.equal(destinoSinCita("/estudios/2-pedro-1", ""), null);
  assert.equal(llegadaDeHash("#desde=1%20Corintios%2012"), "1 Corintios 12");
  assert.equal(llegadaDeHash("#otro"), null);
  const norma = fichas.find((o) => o.slug === "norma-normans-non-normata");
  assert.match(norma?.seoDescription ?? "", /norma que norma y no es normada/);
  assert.match(norma?.seoTitle ?? "", /^Norma normans non normata:/);
  assert.ok((norma?.seoTitle.length ?? 0) >= 50 && (norma?.seoTitle.length ?? 0) <= 60, norma?.seoTitle);
  assert.ok(
    (norma?.seoDescription.length ?? 0) >= 140 && (norma?.seoDescription.length ?? 0) <= 155,
    String(norma?.seoDescription.length),
  );
  assert.ok(norma?.puentes?.some((p) => p.href === "/versiculos/jeremias-29-11"));
  assert.ok(norma?.puentes?.some((p) => p.href === "/versiculos/filipenses-4-13"));
});

test("la puerta de los días 2 a 30 no se indexa, y /gratis canoniza el día 1", () => {
  const puerta = fichaDia({ n: 2, slug: "dia-2", titulo: "Dios ha hablado" }, "Descripción.", true);
  assert.equal(robotsDe(puerta), ROBOTS_PUERTA);
  assert.equal(propDe(puerta, "og:type"), "article");
  assert.equal(puerta.links[0]?.href, `${SITE_ORIGIN}/curso/dia-2`);
  const ultima = fichaDia({ n: 30, slug: "dia-30", titulo: "El último" }, "Descripción.", true);
  assert.equal(robotsDe(ultima), ROBOTS_PUERTA);
  const dia1 = fichaDia({ n: 1, slug: "dia-1", titulo: "La puerta del sabio" }, "Descripción.", false);
  assert.equal(robotsDe(dia1), undefined);
  assert.equal(propDe(dia1, "og:type"), "article");
  const alumno = fichaDia({ n: 30, slug: "dia-30", titulo: "El último" }, "Descripción.", false);
  assert.equal(robotsDe(alumno), undefined);
  const dia1Cerrado = fichaDia({ n: 1, slug: "dia-1", titulo: "La puerta del sabio" }, "Descripción.", true);
  assert.equal(robotsDe(dia1Cerrado), undefined);

  const gratis = pageHead({
    path: "/gratis",
    canonical: "/curso/dia-1",
    title: "Lección gratis",
    description: "El día 1, completo.",
    exact: true,
  });
  assert.equal(gratis.links[0]?.href, `${SITE_ORIGIN}/curso/dia-1`);
  assert.equal(propDe(gratis, "og:url"), `${SITE_ORIGIN}/curso/dia-1`);
  assert.equal(propDe(gratis, "og:type"), "article");
  assert.equal(robotsDe(gratis), undefined);

  assert.equal(ogTypeDe("/"), "website");
  assert.equal(ogTypeDe("/curso"), "website");
  assert.equal(ogTypeDe("/estudios"), "website");
  assert.equal(ogTypeDe("/obras"), "website");
  assert.equal(ogTypeDe("/autor"), "website");
  assert.equal(ogTypeDe("/estudios/2-pedro-1"), "article");
  assert.equal(ogTypeDe("/estudios/2-pedro-1/guia"), "article");
  assert.equal(ogTypeDe("/tratados/isaias-53"), "article");
  assert.equal(ogTypeDe("/versiculos/jeremias-29-11"), "article");
  assert.equal(ogTypeDe("/versiculo/isaias-53-5"), "article");
  assert.equal(ogTypeDe("/obras/norma-normans-non-normata"), "book");
  assert.equal(ogTypeDe("/efata"), "book");

  const jer = VERSICULOS_CONTEXTO.find((v) => v.slug === "jeremias-29-11");
  const fil = VERSICULOS_CONTEXTO.find((v) => v.slug === "filipenses-4-13");
  const isa = VERSICULOS.find((v) => v.slug === "isaias-53-5");
  assert.ok(jer?.seoTitle && fil?.seoTitle && isa?.seoTitle && isa.seoDescription);
  for (const titulo of [jer.seoTitle, fil.seoTitle, isa.seoTitle]) {
    assert.ok(titulo.length >= 50 && titulo.length <= 60, `${titulo.length} ${titulo}`);
  }
  for (const desc of [jer.description, fil.description, isa.seoDescription]) {
    assert.ok(desc.length >= 140 && desc.length <= 155, `${desc.length} ${desc}`);
    assert.match(desc, /[.!?]$/);
  }
  const fichaIsa = pageHead({
    path: "/versiculo/isaias-53-5",
    title: isa.seoTitle,
    description: isa.seoDescription,
    exact: true,
  });
  assert.equal(metaDe(fichaIsa, "description"), isa.seoDescription);
  assert.equal(propDe(fichaIsa, "og:type"), "article");
  const fichaNorma = pageHead({
    path: "/obras/norma-normans-non-normata",
    title: "Norma normans non normata: la Escritura no es normada",
    description: fichas.find((o) => o.slug === "norma-normans-non-normata")?.seoDescription,
    exact: true,
  });
  assert.equal(propDe(fichaNorma, "og:type"), "book");
  const portada = pageHead({ path: "/", title: "Cielo Efata" });
  assert.equal(propDe(portada, "og:type"), "website");
});
