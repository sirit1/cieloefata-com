import { useEffect, useRef } from "react";
import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { CuadernoLado } from "@/components/cuaderno-estudio";
import { EscucharLeccion } from "@/components/escuchar-leccion";
import { IndiceLeccion } from "@/components/indice-leccion";
import { InscripcionCurso } from "@/components/inscripcion-curso";
import { LeccionCuerpo } from "@/components/leccion-curso";
import { Subir } from "@/components/subir";
import { LeccionJsonLd } from "@/components/json-ld";
import { alumnoDeCuenta } from "@/lib/curso/acceso";
import { cargarLeccion } from "@/lib/curso/leccion.functions";
import {
  CURSO_NOMBRE,
  CURSO_PATH,
  CURSO_PUBLICADO,
  DIAS,
  diaPorSlug,
} from "@/lib/curso";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { metaDescription, pageHead, tituloSeccion } from "@/lib/seo";

export const Route = createFileRoute("/curso/$slug")({
  loader: async ({ params }) => {
    const dia = diaPorSlug(params.slug);
    if (!dia) throw notFound();
    const carga = await cargarLeccion({ data: dia.slug });
    return { dia, ...carga };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.dia;
    if (!d) return {};
    return pageHead({
      path: `${CURSO_PATH}/${d.slug}`,
      title: tituloSeccion(`Día ${d.n}: ${d.titulo} · ${CURSO_NOMBRE}`),
      description: loaderData.descripcion,
    });
  },
  component: DiaPage,
});

function DiaPage() {
  const { dia, bloques, cerrado, pendiente, versiculo, descripcion } = Route.useLoaderData();
  const { user } = useCurrentUserState();
  const router = useRouter();
  const inscrito = alumnoDeCuenta(user);
  const pedido = useRef(false);
  const prev = DIAS.find((d) => d.n === dia.n - 1);
  const next = DIAS.find((d) => d.n === dia.n + 1);
  const path = `${CURSO_PATH}/${dia.slug}`;

  useEffect(() => {
    if (!cerrado || !inscrito || pedido.current) return;
    pedido.current = true;
    void router.invalidate();
  }, [cerrado, inscrito, router]);

  if (pendiente) {
    return (
      <main className="casa-escuela">
        <p className="kicker">
          <Link to="/curso" className="underline">
            {CURSO_NOMBRE}
          </Link>{" "}
          · Día {dia.n}
        </p>
        <h1 className="mt-3">{dia.titulo}</h1>
        <p className="mt-6 text-lg leading-relaxed">{descripcion}</p>
        <p className="mt-4 leading-relaxed">
          <Link to="/curso" className="text-link underline">
            Volver al índice
          </Link>
        </p>
      </main>
    );
  }

  if (cerrado && !inscrito) {
    return (
      <main className="casa-escuela">
        <p className="kicker">
          <Link to="/curso" className="underline">
            {CURSO_NOMBRE}
          </Link>{" "}
          · Día {dia.n}
        </p>
        <h1 className="mt-3">{dia.titulo}</h1>
        <InscripcionCurso volver={path} />
      </main>
    );
  }

  if (cerrado) {
    return (
      <main className="casa-escuela">
        <p className="mt-6 leading-relaxed">Abriendo la lección…</p>
      </main>
    );
  }

  return (
    <div className="leccion-marco">
      <main
        id="leccion"
        className="casa-escuela"
        data-cuaderno-shelf="escuela"
        data-dia={dia.n}
        data-titulo={dia.titulo}
        data-cita={dia.cita}
      >
        <LeccionJsonLd
          headline={`Día ${dia.n}. ${dia.titulo}`}
          description={metaDescription(descripcion)}
          path={path}
          published={CURSO_PUBLICADO}
          cursoNombre={CURSO_NOMBRE}
          cursoPath={CURSO_PATH}
        />
        <p className="kicker">
          <Link to="/curso" className="underline">
            {CURSO_NOMBRE}
          </Link>{" "}
          · Día {dia.n}
        </p>
        <h1 className="mt-3">{dia.titulo}</h1>
        <EscucharLeccion dia={dia.n} />
        <p className="casa-una-linea mt-4">
          Versículo para memorizar: {dia.cita}
        </p>
        <p className="kicker mt-4">
          Escuela Bíblica Cielo Efata · Dr. (h. c.) Alejandro Sirit
        </p>
        <IndiceLeccion raiz="leccion" />
        {versiculo ? (
          <aside
            className="casa-verso mt-8"
            data-seccion="Versículo para memorizar"
          >
            <p className="kicker">Versículo para memorizar · {dia.cita}</p>
            <p className="mt-2 font-serif text-xl leading-relaxed">
              «{versiculo}»
            </p>
          </aside>
        ) : null}
        <LeccionCuerpo bloques={bloques} />
        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          Texto bíblico tomado de la versión Reina-Valera © 1960 Sociedades
          Bíblicas en América Latina; © renovado 1988 Sociedades Bíblicas
          Unidas. Reina-Valera 1960® es una marca registrada de Sociedades
          Bíblicas Unidas, y se puede usar solamente bajo licencia.
        </p>
        <nav className="mt-10 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:justify-between">
          {prev ? (
            <Link
              to="/curso/$slug"
              params={{ slug: prev.slug }}
              className="text-link underline"
            >
              ← Día {prev.n}: {prev.titulo}
            </Link>
          ) : (
            <Link to="/curso" className="text-link underline">
              ← Todas las lecciones
            </Link>
          )}
          {next ? (
            <Link
              to="/curso/$slug"
              params={{ slug: next.slug }}
              className="text-link underline"
            >
              Día {next.n}: {next.titulo} →
            </Link>
          ) : (
            <Link to="/curso" className="text-link underline">
              Las lecciones que faltan se entregan a su tiempo →
            </Link>
          )}
        </nav>
        <Subir />
      </main>
      <CuadernoLado dia={{ n: dia.n, titulo: dia.titulo, cita: dia.cita }} />
    </div>
  );
}
