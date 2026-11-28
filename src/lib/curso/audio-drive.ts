import { idAudioLeccion } from "./audios.ts";

const LOGIN = "https://accounts.google.com/";

export function tokenDrive(): string {
  const raw = process.env.GOOGLE_DRIVE_ACCESS_TOKEN ?? process.env.GOOGLE_ACCESS_TOKEN ?? "";
  return raw.trim();
}

export function destinoDrive(id: string, token: string): { url: string; headers: Headers } {
  const headers = new Headers();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
    return {
      url: `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media&supportsAllDrives=true`,
      headers,
    };
  }
  return {
    url: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}&confirm=t`,
    headers,
  };
}

function audioUtil(type: string): boolean {
  return type.includes("audio") || type.includes("octet-stream") || type.includes("mpeg");
}

export async function traerAudioLeccion(
  diaRaw: string,
  request: Request,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  const dia = Number(diaRaw);
  const id = Number.isInteger(dia) ? idAudioLeccion(dia) : null;
  if (!id) return new Response("Esta lección no tiene audio.", { status: 404 });

  const token = tokenDrive();
  const destino = destinoDrive(id, token);
  const range = request.headers.get("range");
  if (range) destino.headers.set("Range", range);

  let upstream: Response;
  try {
    upstream = await fetchImpl(destino.url, {
      method: request.method === "HEAD" ? "GET" : request.method,
      headers: destino.headers,
      redirect: "manual",
    });
  } catch {
    return new Response("No se pudo abrir el audio de la lección.", { status: 502 });
  }

  const location = upstream.headers.get("location") ?? "";
  if (location.startsWith(LOGIN) || (upstream.status >= 300 && upstream.status < 400 && !location)) {
    return new Response("El audio de esta lección no está disponible.", { status: 502 });
  }
  if (upstream.status >= 300 && upstream.status < 400 && location) {
    const seguido = new Headers(destino.headers);
    if (range) seguido.set("Range", range);
    try {
      upstream = await fetchImpl(location, { headers: seguido, redirect: "follow" });
    } catch {
      return new Response("No se pudo abrir el audio de la lección.", { status: 502 });
    }
  }

  const type = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok && upstream.status !== 206) {
    return new Response("El audio de esta lección no está disponible.", { status: 502 });
  }
  if (type && !audioUtil(type)) {
    return new Response("El audio de esta lección no está disponible.", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", type || "audio/mpeg");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "private, max-age=3600");
  const length = upstream.headers.get("content-length");
  const contentRange = upstream.headers.get("content-range");
  if (length) headers.set("Content-Length", length);
  if (contentRange) headers.set("Content-Range", contentRange);
  if (request.method === "HEAD") {
    return new Response(null, { status: upstream.status, headers });
  }
  return new Response(upstream.body, { status: upstream.status, headers });
}
