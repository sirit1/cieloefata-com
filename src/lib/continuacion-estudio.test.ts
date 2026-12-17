import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  afinesDeAula,
  afinesDeObra,
  afinesDeVersiculo,
  afinesDeVersiculoContexto,
} from "./continuacion-estudio.ts";
import { FAQ_CURSO } from "./curso/faq.ts";
import { breadcrumbLd, faqLd, migaCasa } from "./datos-estructurados.ts";
import { SITE_ORIGIN } from "./seo.ts";
import { VERSICULOS } from "./versiculos.ts";
import { faqJsonLd, versiculoContexto } from "./versiculos-contexto.ts";

const PROHIBIDO =
  /lecciones abiertas|30 lecciones|treinta lecciones|se entra por el oído y se sale por la lengua/i;

const DIA_1 = "/curso/dia-1";
const CURSO = "/curso";

function hrefs(enlaces: { href: string }[]) {
  return enlaces.map((e) => e.href);
}

test("las páginas con impresiones enlazan el día 1, el índice y la obra o el estudio real", () => {
  const jeremias = hrefs(afinesDeVersiculoContexto("jeremias-29-11"));
  assert.ok(jeremias.includes("/tratados/el-pensamiento-que-no-era-tuyo"));
  assert.ok(jeremias.includes("/obras/norma-normans-non-normata"));
  assert.equal(jeremias.includes("/objeciones"), false);

  const filipenses = hrefs(afinesDeVersiculoContexto("filipenses-4-13"));
  for (const href of [
    "/tratados/todo-lo-puedo",
    "/estudios/2-corintios-12",
    "/estudios/filipenses-2",
    "/versiculo/2-corintios-12-9",
    "/obras/norma-normans-non-normata",
  ]) {
    assert.ok(filipenses.includes(href), href);
  }

  assert.deepEqual(hrefs(afinesDeVersiculo("isaias-53-5")), [
    "/tratados/isaias-53",
    "/obras/el-siervo-no-tu",
  ]);
  assert.deepEqual(hrefs(afinesDeVersiculo("job-42-5")), ["/obras/cuando-el-cielo-se-cae"]);

  assert.deepEqual(afinesDeAula("estudio", "2-pedro-1"), []);
  const corintios = hrefs(afinesDeAula("estudio", "2-corintios-12"));
  assert.ok(corintios.includes("/versiculo/2-corintios-12-9"));
  assert.ok(corintios.includes("/obras/bastate-mi-gracia"));
  assert.ok(corintios.includes("/versiculos/filipenses-4-13"));
  const marcos = hrefs(afinesDeAula("estudio", "marcos-7"));
  assert.ok(marcos.includes("/versiculo/marcos-7-34"));
  assert.ok(marcos.includes("/obras/efata"));

  const norma = hrefs(afinesDeObra("norma-normans-non-normata"));
  assert.ok(norma.includes("/versiculos/jeremias-29-11"));
  assert.ok(norma.includes("/versiculos/filipenses-4-13"));
  assert.equal(norma.includes("/verdad"), false);

  const bloque = readFileSync(new URL("../components/continuacion-estudio.tsx", import.meta.url), "utf8");
  assert.ok(bloque.includes('to="/curso"'));
  assert.ok(bloque.includes('params={{ slug: "dia-1" }}'));
  assert.equal(bloque.includes(DIA_1) || bloque.includes('slug: "dia-1"'), true);
  assert.equal(PROHIBIDO.test(bloque), false);
  assert.equal(/revelatio/i.test(bloque), false);

  const paginas = [
    "../routes/versiculos/$slug.tsx",
    "../routes/versiculo/$slug.tsx",
    "../components/cierre-aula.tsx",
    "../routes/estudios/un-solo-dios-tres-personas.tsx",
    "../routes/obras/$slug.tsx",
  ];
  for (const pagina of paginas) {
    const fuente = readFileSync(new URL(pagina, import.meta.url), "utf8");
    assert.equal(fuente.includes("<ContinuacionEstudio"), true, pagina);
    assert.equal(PROHIBIDO.test(fuente), false, pagina);
  }
  const normaPagina = readFileSync(new URL("../routes/obras/$slug.tsx", import.meta.url), "utf8");
  assert.ok(normaPagina.includes('obra.slug === "norma-normans-non-normata"'));
  assert.equal(CURSO.startsWith("/curso"), true);
});

test("BreadcrumbList sigue la jerarquía real y el host www", () => {
  const casos = [
    migaCasa({ name: "Curso Experto Bíblico", path: "/curso" }),
    migaCasa(
      { name: "Curso Experto Bíblico", path: "/curso" },
      { name: "Día 1. La puerta del sabio", path: "/curso/dia-1" },
    ),
    migaCasa(
      { name: "Los libros de Cielo Efata", path: "/obras" },
      { name: "Norma normans non normata", path: "/obras/norma-normans-non-normata" },
    ),
    migaCasa(
      { name: "Estudios bíblicos", path: "/estudios" },
      { name: "Añadid a vuestra fe", path: "/estudios/2-pedro-1" },
    ),
    migaCasa(
      { name: "Versículos fuera de contexto", path: "/versiculos" },
      { name: "Jeremías 29:11", path: "/versiculos/jeremias-29-11" },
    ),
    migaCasa(
      { name: "Versículos clave", path: "/versiculo" },
      { name: "Isaías 53:5", path: "/versiculo/isaias-53-5" },
    ),
    migaCasa({ name: "Tratados", path: "/tratados" }),
    migaCasa(
      { name: "Tratados", path: "/tratados" },
      { name: "Todo lo puedo", path: "/tratados/todo-lo-puedo" },
    ),
    migaCasa({ name: "Alejandro Sirit", path: "/autor" }),
  ];
  for (const items of casos) {
    const miga = breadcrumbLd(items);
    assert.equal(miga["@type"], "BreadcrumbList");
    assert.equal(miga.itemListElement[0]?.name, "Cielo Efata");
    assert.equal(miga.itemListElement[0]?.item, `${SITE_ORIGIN}/`);
    assert.equal(miga.itemListElement.at(-1)?.item, `${SITE_ORIGIN}${items.at(-1)?.path}`);
    assert.equal(
      miga.itemListElement.every((e, i) => e.position === i + 1 && e.item.startsWith(`${SITE_ORIGIN}/`)),
      true,
    );
    assert.equal(JSON.stringify(miga).includes("revelatio"), false);
  }
  const rutas = [
    "../routes/curso/index.tsx",
    "../routes/curso/$slug.tsx",
    "../routes/obras/index.tsx",
    "../routes/obras/$slug.tsx",
    "../routes/obras/el-paraclito-eterno.tsx",
    "../routes/estudios/index.tsx",
    "../routes/estudios/$slug.tsx",
    "../routes/estudios/un-solo-dios-tres-personas.tsx",
    "../routes/versiculos/$slug.tsx",
    "../routes/versiculo/$slug.tsx",
    "../routes/tratados.tsx",
    "../routes/tratados/$slug.tsx",
    "../routes/autor.tsx",
  ];
  for (const ruta of rutas) {
    const fuente = readFileSync(new URL(ruta, import.meta.url), "utf8");
    assert.equal(fuente.includes("<BreadcrumbJsonLd"), true, ruta);
  }
  const dia = readFileSync(new URL("../routes/curso/$slug.tsx", import.meta.url), "utf8");
  assert.ok(dia.includes("dia.n === 1"));
});

test("FAQPage del curso y de Isaías 53:5 repite solo lo que la página muestra", () => {
  const curso = faqLd(FAQ_CURSO);
  assert.equal(curso["@type"], "FAQPage");
  assert.equal(curso.mainEntity.length, FAQ_CURSO.length);
  assert.deepEqual(
    curso.mainEntity.map((q) => q.name),
    FAQ_CURSO.map((f) => f.q),
  );
  assert.deepEqual(
    curso.mainEntity.map((q) => q.acceptedAnswer.text),
    FAQ_CURSO.map((f) => f.a),
  );
  const prosa = FAQ_CURSO.map((f) => `${f.q} ${f.a}`).join("\n");
  assert.match(prosa, /trescientas sesenta y cinco lecciones/);
  assert.match(prosa, /No hay rachas ni plazos/);
  assert.match(prosa, /sin cuenta/);
  assert.match(prosa, /misma cuenta del cuaderno/);
  assert.match(prosa, /no emite un título civil ni un grado universitario/);
  assert.equal(PROHIBIDO.test(prosa), false);
  const pagina = readFileSync(new URL("../routes/curso/index.tsx", import.meta.url), "utf8");
  assert.ok(pagina.includes("faqLd(FAQ_CURSO)"));
  assert.ok(pagina.includes("FAQ_CURSO.map"));

  const isa = VERSICULOS.find((v) => v.slug === "isaias-53-5");
  assert.ok(isa?.faq);
  const publicado = `${isa.lectura}\n${isa.strongProsa}`;
  for (const f of isa.faq) {
    for (const frase of f.a.split(/(?<=\.)\s+/)) {
      assert.ok(publicado.includes(frase), frase);
    }
  }
  const faq = faqLd(isa.faq);
  assert.equal(faq["@type"], "FAQPage");
  assert.equal(faq.mainEntity.length, isa.faq.length);
  assert.deepEqual(
    faq.mainEntity.map((q) => q.acceptedAnswer.text),
    isa.faq.map((f) => f.a),
  );
  const ficha = readFileSync(new URL("../routes/versiculo/$slug.tsx", import.meta.url), "utf8");
  assert.ok(ficha.includes("faqLd(v.faq)"));
  assert.ok(ficha.includes("v.faq.map"));

  const largo = versiculoContexto("jeremias-29-11");
  const fil = versiculoContexto("filipenses-4-13");
  assert.ok(largo && fil);
  for (const v of [largo, fil]) {
    const datos = faqJsonLd(v);
    assert.equal(datos["@type"], "FAQPage");
    assert.equal(datos.mainEntity.length, v.faq.length);
    assert.deepEqual(
      datos.mainEntity.map((q) => q.acceptedAnswer.text),
      v.faq.map((f) => f.a),
    );
  }
});

test("el sitemap no vuelve a listar /gratis ni los días 2 a 30, y fecha lo modificado", () => {
  const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  const bloques = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
    const cuerpo = m[1] ?? "";
    return {
      loc: cuerpo.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "",
      lastmod: cuerpo.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    };
  });
  const locs = new Set(bloques.map((b) => b.loc));
  assert.equal(locs.has(`${SITE_ORIGIN}/gratis`), false);
  assert.equal(locs.has(`${SITE_ORIGIN}/curso`), true);
  assert.equal(locs.has(`${SITE_ORIGIN}/curso/dia-1`), true);
  for (let n = 2; n <= 30; n++) {
    assert.equal(locs.has(`${SITE_ORIGIN}/curso/dia-${n}`), false, `dia-${n}`);
  }
  const modificadas = [
    "/curso",
    "/estudios/2-pedro-1",
    "/estudios/2-corintios-12",
    "/estudios/marcos-7",
    "/versiculos/jeremias-29-11",
    "/versiculos/filipenses-4-13",
    "/versiculo/isaias-53-5",
    "/versiculo/job-42-5",
    "/obras/norma-normans-non-normata",
    "/autor",
    "/tratados/todo-lo-puedo",
    "/tratados/isaias-53",
  ];
  for (const path of modificadas) {
    const bloque = bloques.find((b) => b.loc === `${SITE_ORIGIN}${path}`);
    assert.ok(bloque, path);
    assert.equal(bloque.lastmod, "2026-12-17", path);
  }
});
