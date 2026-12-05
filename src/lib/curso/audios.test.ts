import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { redirigirAudioLeccion } from "./audio-publico.ts";
import { diasConAudio, rutaAudioLeccion, urlAudioLeccion } from "./audios.ts";

const URLS: Record<number, string> = {
  1: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-1.mp3",
  2: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-2.mp3",
  3: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-3.mp3",
  4: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-4.mp3",
  5: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-5.mp3",
  6: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-6.mp3",
  7: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-7.mp3",
  8: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-8.mp3",
  9: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-9.mp3",
  10: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-10.mp3",
  11: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-11.mp3",
  12: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-12.mp3",
  13: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-13.mp3",
  14: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-14.mp3",
  15: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-15.mp3",
  16: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-16.mp3",
  17: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-17.mp3",
  18: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-18.mp3",
  19: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-19.mp3",
  20: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-20.mp3",
  21: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-21.mp3",
  22: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-22.mp3",
  23: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-23.mp3",
  24: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-24.mp3",
  25: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-25.mp3",
  26: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-26.mp3",
  27: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-27.mp3",
  28: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-28.mp3",
  29: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-29.mp3",
  30: "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-30.mp3",
};

function diasPublicados(): number[] {
  const src = readFileSync(new URL("./index.ts", import.meta.url), "utf8");
  return [...src.matchAll(/"n": (\d+)/g)].map((m) => Number(m[1]));
}

describe("audios de la lección", () => {
  it("mapea cada día publicado a su MP3 público y conserva la ruta del reproductor", () => {
    const dias = diasPublicados();
    assert.deepEqual(dias, diasConAudio());
    assert.deepEqual(dias, Object.keys(URLS).map(Number));
    for (const n of dias) {
      assert.equal(urlAudioLeccion(n), URLS[n]);
      assert.equal(rutaAudioLeccion(n), `/api/curso/audio/${n}`);
    }
    assert.equal(urlAudioLeccion(0), null);
    assert.equal(urlAudioLeccion(31), null);
    assert.equal(rutaAudioLeccion(31), null);
  });

  it("responde 307 hacia el Blob y no atraviesa el archivo", async () => {
    for (const n of [1, 10, 12, 30]) {
      const res = redirigirAudioLeccion(String(n));
      assert.equal(res.status, 307);
      assert.equal(res.headers.get("location"), URLS[n]);
      assert.equal(await res.text(), "");
    }
    assert.equal(redirigirAudioLeccion("0").status, 404);
    assert.equal(redirigirAudioLeccion("31").status, 404);
    assert.equal(redirigirAudioLeccion("1e1").status, 404);
    assert.equal(redirigirAudioLeccion("01").status, 404);
  });

  it("no guarda token ni identificadores de Drive", () => {
    const mapa = readFileSync(new URL("./audios.ts", import.meta.url), "utf8");
    const redirect = readFileSync(
      new URL("./audio-publico.ts", import.meta.url),
      "utf8",
    );
    const ruta = readFileSync(
      new URL("../../routes/api/curso/audio/$dia.ts", import.meta.url),
      "utf8",
    );
    const junto = `${mapa}\n${redirect}\n${ruta}`;
    assert.match(ruta, /redirigirAudioLeccion/);
    assert.doesNotMatch(
      junto,
      /GOOGLE_DRIVE|GOOGLE_ACCESS|googleapis|drive\.google|audio-drive|Bearer /,
    );
    assert.doesNotMatch(mapa, /1tuHUm74jzpxyQPI6z2EpLLvjEax0JrpB/);
  });
});
