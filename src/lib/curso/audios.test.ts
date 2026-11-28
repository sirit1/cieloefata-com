import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { traerAudioLeccion } from "./audio-drive.ts";
import { diasConAudio, idAudioLeccion, rutaAudioLeccion } from "./audios.ts";

function diasPublicados(): number[] {
  const src = readFileSync(new URL("./index.ts", import.meta.url), "utf8");
  return [...src.matchAll(/"n": (\d+)/g)].map((m) => Number(m[1]));
}

describe("audios de la lección", () => {
  it("tiene un archivo para cada día publicado del curso", () => {
    const dias = diasPublicados();
    assert.ok(dias.length >= 30);
    for (const n of dias) {
      const id = idAudioLeccion(n);
      assert.ok(id, `falta el audio del día ${n}`);
      assert.match(id, /^[\w-]{20,}$/);
      assert.equal(rutaAudioLeccion(n), `/api/curso/audio/${n}`);
    }
  });

  it("reenvía el mpeg y no entrega la página de acceso de Drive", async () => {
    const ok = await traerAudioLeccion(
      "1",
      new Request("http://local/api/curso/audio/1"),
      async () =>
        new Response(new Uint8Array([0xff, 0xfb, 0x90, 0x00]), {
          status: 200,
          headers: { "content-type": "audio/mpeg", "content-length": "4" },
        }),
    );
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get("content-type"), "audio/mpeg");
    assert.equal(new Uint8Array(await ok.arrayBuffer()).length, 4);

    const cerrado = await traerAudioLeccion(
      "12",
      new Request("http://local/api/curso/audio/12"),
      async () =>
        new Response(null, {
          status: 303,
          headers: { location: "https://accounts.google.com/ServiceLogin" },
        }),
    );
    assert.equal(cerrado.status, 502);
    const desconocido = await traerAudioLeccion("0", new Request("http://local/"), async () => new Response());
    assert.equal(desconocido.status, 404);
  });

  it("apunta el día 1 al MP3 reescrito de La puerta del sabio", () => {
    assert.equal(idAudioLeccion(1), "1_VAcodaLcK4OLQtR-CHWlwTGU8jXVwUI");
    assert.deepEqual(diasConAudio().slice(0, 3), [1, 2, 3]);
    assert.equal(idAudioLeccion(31), null);
  });
});
