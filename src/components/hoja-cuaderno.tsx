import { useEffect, useState, type FormEvent } from "react";
import { GROK_PROVIDERS, signIn } from "@/lib/auth/client";
import { apartadoEnVista } from "@/lib/cuaderno-dom";
import { useCasa } from "@/lib/use-casa";
import { notaNueva, titularDe, type CasaNote } from "@/lib/revelatio-casa";

type Leccion = { n: number; titulo: string; cita: string };

function deEstaLeccion(note: CasaNote, leccion: Leccion): boolean {
  if (note.deleted) return false;
  if (note.ref === leccion.cita || note.verse === leccion.cita) return true;
  const titulo = `Día ${leccion.n}: ${leccion.titulo}`;
  return note.ref.includes(titulo) || note.body.startsWith(titulo);
}

export function HojaCuaderno({ leccion }: { leccion: Leccion | null }) {
  const casa = useCasa();
  const [texto, setTexto] = useState("");
  const [donde, setDonde] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState("");
  const callback =
    typeof window === "undefined" ? "/curso" : `${window.location.pathname}${window.location.search}`;

  useEffect(() => {
    const leer = () => setDonde(apartadoEnVista().seccion);
    leer();
    window.addEventListener("scroll", leer, { passive: true });
    window.addEventListener("resize", leer);
    return () => {
      window.removeEventListener("scroll", leer);
      window.removeEventListener("resize", leer);
    };
  }, [leccion?.n]);

  const vivas = casa.notas.filter((note) => !note.deleted);
  const aqui = leccion ? vivas.filter((note) => deEstaLeccion(note, leccion)) : [];
  const resto = leccion ? vivas.filter((note) => !deEstaLeccion(note, leccion)) : vivas;
  const titulo = leccion ? `Día ${leccion.n}: ${leccion.titulo}` : "Cuaderno";

  async function guardar(e: FormEvent) {
    e.preventDefault();
    const body = texto.trim();
    if (!body) return;
    if (!casa.sesion) {
      casa.entrar();
      return;
    }
    setGuardando(true);
    setAviso("");
    try {
      await casa.guardar([
        notaNueva({
          ref: leccion?.cita || "Cielo Efata",
          verse: leccion?.cita,
          body,
          kind: "texto",
        }),
      ]);
      setTexto("");
    } catch {
      setAviso("No se pudo guardar la nota.");
    } finally {
      setGuardando(false);
    }
  }

  async function quitar(note: CasaNote) {
    try {
      await casa.guardar([{ ...note, deleted: true, updated: new Date().toISOString() }]);
    } catch {
      setAviso("No se pudo quitar la nota.");
    }
  }

  return (
    <article className="hoja-rayada" aria-label={titulo}>
      <div className="hoja-cuerpo">
        <p className="hoja-pestaña">Cuaderno</p>
        <h2 className="hoja-titulo">{titulo}</h2>
        {leccion ? <p className="hoja-cita">{leccion.cita}</p> : null}
        {leccion ? <p className="hoja-donde">Estás en: {donde || "el comienzo de la lección"}</p> : null}
        {casa.sesion ? <p className="hoja-titular">{titularDe(casa.sesion)}</p> : null}
        {casa.sesion ? (
          <form className="hoja-forma" onSubmit={(e) => void guardar(e)}>
            <label>
              Nota
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                rows={4}
                required
              />
            </label>
            <button type="submit" disabled={guardando}>
              {guardando ? "Guardando…" : "Guardar la nota"}
            </button>
          </form>
        ) : (
          <div className="hoja-entrada">
            <p>Entra con la cuenta Peregrino. El mismo cuaderno se abre aquí y en RevelatiO.</p>
            {GROK_PROVIDERS.map((p) => (
              <button
                key={p.providerId}
                type="button"
                onClick={() => void signIn(p.providerId, { callbackURL: callback })}
              >
                Entrar con {p.label}
              </button>
            ))}
          </div>
        )}
        {aviso || casa.error ? <p className="hoja-aviso">{aviso || casa.error}</p> : null}
        <ul className="hoja-notas">
          {aqui.map((note) => (
            <Nota key={note.id} note={note} onQuitar={() => void quitar(note)} />
          ))}
          {aqui.length === 0 && casa.sesion ? <li className="hoja-vacia">Esta lección todavía no tiene notas.</li> : null}
          {resto.length > 0 ? (
            <li className="hoja-resto">{leccion ? "El resto del cuaderno" : "Notas"}</li>
          ) : null}
          {resto.map((note) => (
            <Nota key={note.id} note={note} onQuitar={() => void quitar(note)} />
          ))}
        </ul>
      </div>
    </article>
  );
}

function Nota({ note, onQuitar }: { note: CasaNote; onQuitar: () => void }) {
  return (
    <li>
      {note.ref ? <p className="hoja-ref">{note.ref}</p> : null}
      <p className="hoja-cuerpo-nota">{note.body}</p>
      <button type="button" className="hoja-quitar" onClick={onQuitar}>
        Quitar
      </button>
    </li>
  );
}
