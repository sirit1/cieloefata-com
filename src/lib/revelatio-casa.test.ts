import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CASA_MESSAGE_SOURCE,
  REVELATIO_ORIGIN,
  aplicarMensaje,
  leerMensajeCasa,
  notaNueva,
  notasDe,
  serializarSesion,
  sesionDe,
  sincronizarCuaderno,
  titularDe,
  urlEntrada,
  type CasaStore,
} from "./revelatio-casa.ts";

function store(inicial: string | null = null): CasaStore {
  let value = inicial;
  return {
    get: () => value,
    set: (next) => {
      value = next;
    },
  };
}

const popup = {};

describe("mensaje del popup", () => {
  it("acepta el token casa_ solo desde revelatio.app y la ventana abierta", () => {
    const msg = leerMensajeCasa(
      {
        origin: REVELATIO_ORIGIN,
        source: popup,
        data: {
          source: CASA_MESSAGE_SOURCE,
          type: "signed-in",
          ok: true,
          token: "casa_abc123",
          nombre: "Ana",
        },
      },
      popup,
    );
    assert.equal(msg?.type, "signed-in");
    assert.equal(msg?.token, "casa_abc123");
    assert.equal(msg?.nombre, "Ana");
  });

  it("rechaza otro origen, otra fuente y un token que no es casa_", () => {
    assert.equal(
      leerMensajeCasa(
        {
          origin: "https://cieloefata.com",
          source: popup,
          data: { source: CASA_MESSAGE_SOURCE, type: "signed-in", token: "casa_abc" },
        },
        popup,
      ),
      null,
    );
    assert.equal(
      leerMensajeCasa(
        {
          origin: REVELATIO_ORIGIN,
          source: {},
          data: { source: CASA_MESSAGE_SOURCE, type: "signed-in", token: "casa_abc" },
        },
        popup,
      ),
      null,
    );
    assert.equal(
      leerMensajeCasa(
        {
          origin: REVELATIO_ORIGIN,
          source: popup,
          data: { source: "otro", type: "signed-in", token: "casa_abc" },
        },
        popup,
      ),
      null,
    );
    assert.equal(
      leerMensajeCasa(
        {
          origin: REVELATIO_ORIGIN,
          source: popup,
          data: { source: CASA_MESSAGE_SOURCE, type: "signed-in", token: "jwt.algo" },
        },
        popup,
      ),
      null,
    );
  });
});

describe("cuaderno remoto", () => {
  it("guarda la sesión y suelta el token si el cuaderno responde 401", async () => {
    const memoria = store();
    aplicarMensaje(
      { type: "signed-in", ok: true, token: "casa_abc123", nombre: "Ana" },
      memoria,
    );
    assert.equal(sesionDe(memoria.get())?.nombre, "Ana");
    assert.equal(titularDe(sesionDe(memoria.get())), "Ana");

    const fetchImpl: typeof fetch = async () => new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 });
    const out = await sincronizarCuaderno(memoria, fetchImpl);
    assert.equal(out.sesion, null);
    assert.equal(memoria.get(), null);
  });

  it("lee las notas que devuelve RevelatiO", async () => {
    const memoria = store(serializarSesion({ token: "casa_abc123" }));
    const fetchImpl: typeof fetch = async (_url, init) => {
      const headers = new Headers(init?.headers);
      assert.equal(headers.get("authorization"), "Bearer casa_abc123");
      return new Response(
        JSON.stringify({
          notes: [
            {
              id: "n1",
              ref: "Esdras 7:10",
              body: "La puerta",
              kind: "texto",
              via: "escuela",
              at: "2026-11-28T00:00:00.000Z",
              updated: "2026-11-28T00:00:00.000Z",
            },
          ],
          titular: { nombre: "Ana" },
        }),
        { status: 200 },
      );
    };
    const out = await sincronizarCuaderno(memoria, fetchImpl);
    assert.equal(out.notes.length, 1);
    assert.equal(out.notes[0]?.ref, "Esdras 7:10");
    assert.equal(out.sesion?.nombre, "Ana");
    assert.equal(notasDe({ notes: [{ id: "" }] }).length, 0);
  });

  it("arma la entrada con el origen de esta casa", () => {
    assert.equal(
      urlEntrada("https://www.cieloefata.com"),
      "https://revelatio.app/entrar?popup=1&origen=https%3A%2F%2Fwww.cieloefata.com",
    );
    const nota = notaNueva({ ref: "Esdras 7:10", body: "Nota", kind: "texto" });
    assert.equal(nota.via, "escuela");
    assert.equal(nota.ref, "Esdras 7:10");
  });
});
