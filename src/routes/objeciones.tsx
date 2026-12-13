import { createFileRoute, Link } from "@tanstack/react-router";
import { Compartir } from "@/components/compartir";
import { Volver } from "@/components/volver";
import { rutaPregunta, slugPregunta } from "@/lib/versiculos-contexto";
import { OBJECIONES, OBJECIONES_INTRO } from "@/lib/objeciones";
import { pageHead, tituloSeccion } from "@/lib/seo";
import { indiceTratado } from "@/lib/tratados-indice";
import { esTratado } from "@/lib/clasificacion";

export const Route = createFileRoute("/objeciones")({
  component: ObjecionesPage,
  head: () =>
    pageHead({
      path: "/objeciones",
      title: tituloSeccion("Objeciones"),
      description:
        "Versículos que se citan solos —Filipenses 4:13, Jeremías 29:11 y los demás— leídos otra vez dentro de su capítulo en los tratados de Cielo Efata.",
    }),
});

function ObjecionesPage() {
  return (
    <main className="mx-auto max-w-[44em] px-4 py-16 md:py-24">
      <Volver />
      <p className="kicker">Versículos fuera de contexto</p>
      <h1 className="mt-2 font-serif text-4xl">Objeciones</h1>
      <p className="mt-6 text-lg leading-relaxed">{OBJECIONES_INTRO}</p>
      <ul className="mt-12 divide-y divide-rule border-y border-rule">
        {OBJECIONES.map((item) => {
          const tratado = indiceTratado(item.tratadoSlug);
          const slug = slugPregunta(item);
          const ruta = rutaPregunta(slug);
          const larga = ruta.startsWith("/versiculos/");
          return (
            <li key={item.tratadoSlug} id={item.tratadoSlug} className="scroll-mt-24 py-6">
              <p className="font-sans text-sm tracking-wide text-gold">{item.verse}</p>
              <h2 className="mt-1 font-serif text-2xl">{item.lemma}</h2>
              <p className="mt-3 leading-relaxed">{item.lead}</p>
              {tratado ? (
                <Link
                  to="/tratados/$slug"
                  params={{ slug: tratado.slug }}
                  className="mt-3 inline-block font-sans text-sm text-link underline"
                >
                  {esTratado(tratado.slug) ? "Escudriñar el tratado" : "Escudriñar el estudio"} · {tratado.title}
                </Link>
              ) : null}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {larga ? (
                  <Link to="/versiculos/$slug" params={{ slug }} className="chip">
                    Explicación y reflexión
                  </Link>
                ) : (
                  <Link to="/preguntas/$slug" params={{ slug }} className="chip">
                    El versículo y la respuesta breve
                  </Link>
                )}
                <Compartir titulo={`¿Qué significa ${item.verse}?`} ruta={ruta} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-10 font-sans text-sm">
        <Link to="/tratados" className="text-link underline">
          Todos los tratados
        </Link>
        {" · "}
        <Link to="/metodo" className="text-link underline">
          El método que restituye el párrafo
        </Link>
        {" · "}
        <Link to="/buscar" className="text-link underline">
          Buscar por pasaje o tema
        </Link>
      </p>
    </main>
  );
}
