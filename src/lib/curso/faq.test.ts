import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CURSO_CUENTA, CURSO_LEAD, CURSO_RITMO } from "./acceso.ts";
import { FAQ_CURSO } from "./faq.ts";

const PROHIBIDO =
  /lecciones abiertas|30 lecciones|treinta lecciones|se entra por el oído y se sale por la lengua/i;

test("las respuestas del curso son frases ya publicadas en /curso", () => {
  assert.equal(FAQ_CURSO[0]?.a, CURSO_LEAD);
  assert.equal(FAQ_CURSO[1]?.a, CURSO_RITMO);
  assert.ok(CURSO_CUENTA.startsWith(FAQ_CURSO[2]?.a ?? ""));
  assert.match(FAQ_CURSO[2]?.a ?? "", /El curso no se cobra/);
  assert.match(FAQ_CURSO[2]?.a ?? "", /sin cuenta/);
  assert.match(FAQ_CURSO[2]?.a ?? "", /misma cuenta del cuaderno/);
  assert.equal((FAQ_CURSO[2]?.a ?? "").includes("treinta"), false);
  assert.match(FAQ_CURSO[3]?.a ?? "", /Al finalizar el curso hay certificado/);
  assert.match(FAQ_CURSO[3]?.a ?? "", /no emite un título civil ni un grado universitario/);
  assert.match(FAQ_CURSO[3]?.a ?? "", /presentado y aprobado la tesina/);
  const pagina = readFileSync(new URL("../../routes/curso/index.tsx", import.meta.url), "utf8");
  assert.ok(pagina.includes("no emite un título civil ni un grado universitario"));
  assert.ok(pagina.includes("presentado y aprobado la tesina"));
  assert.equal(PROHIBIDO.test(FAQ_CURSO.map((f) => f.a).join("\n")), false);
  assert.equal(PROHIBIDO.test(pagina), false);
});
