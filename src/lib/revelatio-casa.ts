/**
 * Cuenta y cuaderno de RevelatiO, leídos desde Cielo Efata.
 * La sesión de cookie no cruza orígenes: el navegador abre
 * https://revelatio.app/entrar?popup=1 y recibe un token corto `casa_`
 * por postMessage. Las notas viven en https://revelatio.app/api/casa/cuaderno.
 */

export const REVELATIO_ORIGIN = "https://revelatio.app";
export const CASA_API = `${REVELATIO_ORIGIN}/api/casa/cuaderno`;
export const CASA_STORAGE_KEY = "revelatio-casa";
export const CASA_MESSAGE_SOURCE = "revelatio-cuaderno";
export const CASA_EVENT = "revelatio-casa";

const TOKEN = /^casa_[A-Za-z0-9]+$/;
const KINDS = ["texto", "idea", "voz", "recorte", "decision"] as const;
const VIAS = ["escuela", "lab"] as const;

export type CasaKind = (typeof KINDS)[number];
export type CasaVia = (typeof VIAS)[number];

export type CasaNote = {
  id: string;
  ref: string;
  body: string;
  verse?: string;
  kind: CasaKind;
  via: CasaVia;
  at: string;
  updated: string;
  deleted?: boolean;
  pinned?: boolean;
};

export type CasaSession = {
  token: string;
  nombre?: string;
  email?: string;
  image?: string;
};

export type CasaAuthMessage = {
  type: "signed-in" | "cancelled" | "error";
  ok: boolean;
  token?: string;
  error?: string;
  nombre?: string;
  email?: string;
  image?: string;
};

export class CasaAuthError extends Error {
  constructor() {
    super("unauthorized");
    this.name = "CasaAuthError";
  }
}

export type CasaStore = {
  get(): string | null;
  set(value: string | null): void;
};

type MensajeEntrada = {
  origin: string;
  source: unknown;
  data: unknown;
};

function texto(value: unknown, max = 240): string | undefined {
  if (typeof value !== "string") return undefined;
  const clean = value.replace(/\s+/g, " ").trim();
  if (!clean) return undefined;
  return clean.slice(0, max);
}

function campo(data: Record<string, unknown>, keys: string[], max = 240): string | undefined {
  for (const key of keys) {
    const value = texto(data[key], max);
    if (value) return value;
  }
  return undefined;
}

export function sesionValida(value: unknown): CasaSession | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  const token = texto(row.token, 80);
  if (!token || !TOKEN.test(token)) return null;
  return {
    token,
    nombre: campo(row, ["nombre", "name", "titular"]),
    email: campo(row, ["email"], 320),
    image: campo(row, ["image", "foto", "picture"], 2000),
  };
}

export function sesionDe(raw: string | null): CasaSession | null {
  if (!raw) return null;
  try {
    return sesionValida(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function serializarSesion(sesion: CasaSession): string {
  return JSON.stringify({
    token: sesion.token,
    nombre: sesion.nombre,
    email: sesion.email,
    image: sesion.image,
  });
}

/** Acepta solo el mensaje del popup de RevelatiO. Origen y source se comprueban. */
export function leerMensajeCasa(event: MensajeEntrada, popup: object | null): CasaAuthMessage | null {
  if (event.origin !== REVELATIO_ORIGIN) return null;
  if (popup && event.source !== popup) return null;
  if (!event.data || typeof event.data !== "object") return null;
  const data = event.data as Record<string, unknown>;
  if (data.source !== CASA_MESSAGE_SOURCE) return null;
  const type = data.type;
  if (type !== "signed-in" && type !== "cancelled" && type !== "error") return null;
  const token = texto(data.token, 80);
  if (type === "signed-in" && (!token || !TOKEN.test(token))) return null;
  return {
    type,
    ok: data.ok === true || type === "signed-in",
    token: type === "signed-in" ? token : undefined,
    error: texto(data.error, 300),
    nombre: campo(data, ["nombre", "name", "titular"]),
    email: campo(data, ["email"], 320),
    image: campo(data, ["image", "foto", "picture"], 2000),
  };
}

export function perfilDe(json: unknown): Partial<CasaSession> {
  if (!json || typeof json !== "object") return {};
  const row = json as Record<string, unknown>;
  const nested = [row.titular, row.user, row.cuenta, row.perfil].find(
    (item) => item && typeof item === "object",
  ) as Record<string, unknown> | undefined;
  const source = nested ?? row;
  return {
    nombre: campo(source, ["nombre", "name", "titular", "displayName"]),
    email: campo(source, ["email"], 320),
    image: campo(source, ["image", "foto", "picture", "photoLink"], 2000),
  };
}

function notaDe(value: unknown): CasaNote | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  const id = texto(row.id, 80);
  const ref = texto(row.ref, 500) ?? "";
  const body = typeof row.body === "string" ? row.body.slice(0, 20000) : "";
  const kind = KINDS.includes(row.kind as CasaKind) ? (row.kind as CasaKind) : "texto";
  const via = VIAS.includes(row.via as CasaVia) ? (row.via as CasaVia) : "escuela";
  const at = texto(row.at, 40) ?? new Date(0).toISOString();
  const updated = texto(row.updated, 40) ?? at;
  if (!id) return null;
  return {
    id,
    ref,
    body,
    verse: texto(row.verse, 500),
    kind,
    via,
    at,
    updated,
    deleted: row.deleted === true,
    pinned: row.pinned === true,
  };
}

export function notasDe(json: unknown): CasaNote[] {
  const list = json && typeof json === "object" ? (json as { notes?: unknown }).notes : null;
  if (!Array.isArray(list)) return [];
  return list.flatMap((item) => {
    const note = notaDe(item);
    return note ? [note] : [];
  });
}

export function urlEntrada(origen: string): string {
  return `${REVELATIO_ORIGIN}/entrar?popup=1&origen=${encodeURIComponent(origen)}`;
}

export function aplicarMensaje(msg: CasaAuthMessage, store: CasaStore): CasaSession {
  if (msg.type !== "signed-in" || !msg.token) {
    throw new Error(
      msg.type === "cancelled" ? "Entrada cancelada." : msg.error || "No se pudo entrar.",
    );
  }
  const sesion: CasaSession = {
    token: msg.token,
    nombre: msg.nombre,
    email: msg.email,
    image: msg.image,
  };
  store.set(serializarSesion(sesion));
  return sesion;
}

async function pedir(
  token: string,
  init: RequestInit,
  fetchImpl: typeof fetch,
): Promise<{ notes: CasaNote[]; perfil: Partial<CasaSession> }> {
  const res = await fetchImpl(CASA_API, {
    ...init,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...(init.headers ?? {}),
    },
  });
  if (res.status === 401) throw new CasaAuthError();
  if (!res.ok) throw new Error("cuaderno");
  const json: unknown = await res.json();
  return { notes: notasDe(json), perfil: perfilDe(json) };
}

export function leerCuaderno(
  token: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ notes: CasaNote[]; perfil: Partial<CasaSession> }> {
  return pedir(token, { method: "GET" }, fetchImpl);
}

export function escribirCuaderno(
  token: string,
  notes: CasaNote[],
  fetchImpl: typeof fetch = fetch,
): Promise<{ notes: CasaNote[]; perfil: Partial<CasaSession> }> {
  return pedir(
    token,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes }),
    },
    fetchImpl,
  );
}

/** Si el token guardado ya no vale, se suelta. La siguiente entrada abre el popup. */
export async function sincronizarCuaderno(
  store: CasaStore,
  fetchImpl: typeof fetch = fetch,
): Promise<{ sesion: CasaSession | null; notes: CasaNote[] }> {
  const sesion = sesionDe(store.get());
  if (!sesion) return { sesion: null, notes: [] };
  try {
    const { notes, perfil } = await leerCuaderno(sesion.token, fetchImpl);
    const next: CasaSession = {
      token: sesion.token,
      nombre: perfil.nombre || sesion.nombre,
      email: perfil.email || sesion.email,
      image: perfil.image || sesion.image,
    };
    store.set(serializarSesion(next));
    return { sesion: next, notes };
  } catch (err) {
    if (err instanceof CasaAuthError) {
      store.set(null);
      return { sesion: null, notes: [] };
    }
    throw err;
  }
}

export function almacenCasa(): CasaStore {
  return {
    get() {
      if (typeof window === "undefined") return null;
      try {
        return window.localStorage.getItem(CASA_STORAGE_KEY);
      } catch {
        return null;
      }
    },
    set(value) {
      if (typeof window === "undefined") return;
      try {
        if (value) window.localStorage.setItem(CASA_STORAGE_KEY, value);
        else window.localStorage.removeItem(CASA_STORAGE_KEY);
      } catch {
        /* almacenamiento no disponible */
      }
    },
  };
}

export function publicarCasa(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CASA_EVENT));
}

export function abrirEntradaRevelatio(): Window | null {
  if (typeof window === "undefined") return null;
  return window.open(
    urlEntrada(window.location.origin),
    "revelatio-entrar",
    "popup,width=480,height=720",
  );
}

export function esperarMensajeCasa(popup: Window, timeoutMs = 5 * 60 * 1000): Promise<CasaAuthMessage> {
  return new Promise((resolve, reject) => {
    let cerrado = false;
    const timer = window.setTimeout(() => {
      limpiar();
      reject(new Error("La entrada no respondió."));
    }, timeoutMs);
    const poll = window.setInterval(() => {
      if (popup.closed) {
        limpiar();
        resolve({ type: "cancelled", ok: false });
      }
    }, 400);
    function onMsg(event: MessageEvent) {
      const msg = leerMensajeCasa(event, popup);
      if (!msg) return;
      limpiar();
      resolve(msg);
    }
    function limpiar() {
      if (cerrado) return;
      cerrado = true;
      window.clearTimeout(timer);
      window.clearInterval(poll);
      window.removeEventListener("message", onMsg);
    }
    window.addEventListener("message", onMsg);
  });
}

export function notaNueva(input: {
  ref: string;
  body: string;
  verse?: string;
  kind?: CasaKind;
}): CasaNote {
  const ahora = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    ref: input.ref.slice(0, 500),
    body: input.body.slice(0, 20000),
    verse: input.verse?.slice(0, 500),
    kind: input.kind ?? "texto",
    via: "escuela",
    at: ahora,
    updated: ahora,
  };
}

export function titularDe(sesion: CasaSession | null): string {
  if (!sesion) return "";
  return sesion.nombre || sesion.email || "Cuenta Peregrino";
}
