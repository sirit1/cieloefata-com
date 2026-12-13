import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { FELIPE_ENTRADA, FELIPE_HREF } from "./felipe-entrada.ts";

const PROHIBIDO = /inteligencia artificial|\bIA\b|chatbot|algoritmo|robot|asistente virtual/i;

describe("entrada a Felipe", () => {
  it("abre la vista previa de Felipe que ya responde, con voz, companero y la llegada desde Cielo", () => {
    assert.equal(
      FELIPE_HREF,
      "https://revelatio-git-cursor-felipe-vista-previa-e0f8-sirit1s-projects.vercel.app/companero?voz=1&companero=1&desde=cielo",
    );
    const url = new URL(FELIPE_HREF);
    assert.equal(url.pathname, "/companero");
    assert.equal(url.searchParams.get("voz"), "1");
    assert.equal(url.searchParams.get("companero"), "1");
    assert.equal(url.searchParams.get("desde"), "cielo");
    assert.deepEqual([...url.searchParams.keys()].sort(), ["companero", "desde", "voz"]);
    assert.equal(url.hash, "");
  });

  it("habla de un compañero para leer la Escritura, sin nombrar una máquina", () => {
    const texto = Object.values(FELIPE_ENTRADA).join(" ");
    assert.match(texto, /compañero para leer la Escritura al lado de la persona/);
    assert.equal(PROHIBIDO.test(texto), false);
    assert.equal(FELIPE_ENTRADA.titulo, "Felipe");
    assert.equal(FELIPE_ENTRADA.accion, "Leer la Escritura con Felipe");
  });

  it("queda después de las puertas y no entra en la primera pantalla ni en las anclas", () => {
    const src = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
    const puertas = src.indexOf('id="puertas"');
    const casas = src.indexOf('id="casas"');
    assert.ok(puertas > 0 && casas > puertas);
    const entre = src.slice(puertas, casas);
    assert.match(entre, /FELIPE_HREF/);
    assert.match(entre, /FELIPE_ENTRADA\.kicker/);
    assert.match(entre, /FELIPE_ENTRADA\.titulo/);
    assert.match(entre, /FELIPE_ENTRADA\.linea/);
    assert.match(entre, /FELIPE_ENTRADA\.accion/);
    assert.match(entre, /data-sin-vuelta/);
    const vuelta = readFileSync(new URL("../components/enlaces-vuelta.tsx", import.meta.url), "utf8");
    const aplicar = vuelta.slice(vuelta.indexOf("function aplicar"));
    assert.match(aplicar, /data-sin-vuelta[\s\S]*conVueltaCielo/);
    const antes = src.slice(0, puertas);
    assert.equal(antes.includes("revelatio.app/companero"), false);
    assert.equal(antes.includes("felipe-titulo"), false);
    const anclas = antes.slice(antes.indexOf('aria-label="En esta página"'), antes.indexOf("</nav>"));
    assert.equal(/felipe|compañero/i.test(anclas), false);
    assert.equal(PROHIBIDO.test(src), false);
  });
});
