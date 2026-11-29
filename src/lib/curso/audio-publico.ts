import { urlAudioLeccion } from "./audios.ts";

/**
 * 307, no un cuerpo. El MP3 pesa ~20 MB y el Blob ya responde 206 con
 * Accept-Ranges. Un 302 también seguiría el GET, pero el 307 obliga a repetir
 * el mismo método y el Range en la URL pública.
 */
export function redirigirAudioLeccion(diaRaw: string): Response {
  if (!/^[1-9]\d*$/.test(diaRaw)) {
    return new Response("Esta lección no tiene audio.", { status: 404 });
  }
  const url = urlAudioLeccion(Number(diaRaw));
  if (!url)
    return new Response("Esta lección no tiene audio.", { status: 404 });
  return new Response(null, {
    status: 307,
    headers: {
      Location: url,
      "Cache-Control": "public, max-age=300",
    },
  });
}
