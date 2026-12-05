import { createFileRoute, Link } from "@tanstack/react-router";
import { CursoJsonLd } from "@/components/json-ld";
import { Subir } from "@/components/subir";
import { CURSO_NOMBRE, CURSO_PATH, DIAS } from "@/lib/curso";
import {
  CURSO_CUENTA,
  CURSO_DESCRIPCION,
  CURSO_ESCRITO_HASTA,
  CURSO_LEAD,
  CURSO_RITMO,
  CURSO_TITULO,
} from "@/lib/curso/acceso";
import { pageHead, tituloSeccion } from "@/lib/seo";

const MUESTRA_CERTIFICADO = "/brand/certificado-curso-experto-muestra.jpg";
const escritos = DIAS.filter((d) => d.n <= CURSO_ESCRITO_HASTA);
const porEscribir = DIAS.filter((d) => d.n > CURSO_ESCRITO_HASTA);
const dia1 = escritos[0];

const RIGOR =
  "El curso está diseñado a nivel de rigor de un Master of Theology (Th.M.), con la exigencia propia de quien estudia para presentarse aprobado; Cielo Efata, sin embargo, no emite un título civil ni un grado universitario. Quien aprueba el examen de un módulo recibe un certificado tokenizado, con un código único verificable en cieloefata.com/certificado, donde la consulta dice si es válido, a nombre de quién, de qué módulo y en qué fecha, sin mostrar el correo. El certificado del curso completo se entrega solo cuando el alumno ha presentado y aprobado la tesina.";

export const Route = createFileRoute("/curso/")({
  head: () =>
    pageHead({
      path: CURSO_PATH,
      title: tituloSeccion(CURSO_TITULO),
      description: CURSO_DESCRIPCION,
      exact: true,
      image: MUESTRA_CERTIFICADO,
      imageWidth: 1100,
      imageHeight: 777,
    }),
  component: CursoPage,
});

function CursoPage() {
  return (
    <main className="casa-escuela">
      <CursoJsonLd
        nombre={CURSO_NOMBRE}
        description={CURSO_DESCRIPCION}
        path={CURSO_PATH}
        lecciones={escritos.map((d) => ({
          name: `Día ${d.n}. ${d.titulo}`,
          path: `${CURSO_PATH}/${d.slug}`,
        }))}
      />
      <nav className="casa-anclas" aria-label="En esta sección">
        <a href="#lecciones">Días 1 al 10</a>
        <a href="#siguientes">Lo que sigue</a>
      </nav>
      <header className="casa-hero">
        <div>
          <p className="kicker">Escuela Bíblica Cielo Efata</p>
          <h1 className="mt-3">{CURSO_NOMBRE}</h1>
          <p className="casa-una-linea mt-4">{CURSO_LEAD}</p>
          <p className="kicker mt-4">Dr. (h. c.) Alejandro Sirit</p>
        </div>
        <img
          src="/brand/seal-full.webp"
          alt=""
          width={120}
          height={120}
          className="casa-sello"
        />
      </header>
      <p className="mt-6 text-lg leading-relaxed">
        Esta escuela camina la Escritura entera con el método V.E.R.D.A.D., no para acumular datos, sino para conocer a
        Dios, con el texto de la Reina-Valera 1960 en la mano y el capítulo sin recortar. {CURSO_RITMO}
      </p>
      <p className="mt-4 leading-relaxed">{CURSO_CUENTA}</p>
      <p className="mt-4 leading-relaxed">{RIGOR}</p>
      <figure className="casa-muestra">
        <Link to="/certificado" className="casa-muestra-foto">
          <img
            src={MUESTRA_CERTIFICADO}
            alt="Muestra del anverso del certificado del Curso Experto Bíblico."
            width={1100}
            height={777}
            decoding="async"
          />
        </Link>
        <figcaption>
          Muestra del certificado de la Escuela Bíblica. El certificado auténtico lleva un código único: se escribe en{" "}
          <Link to="/certificado" className="text-link underline">
            cieloefata.com/certificado
          </Link>{" "}
          y la consulta dice si es válido, a nombre de quién, de qué módulo y en qué fecha. No muestra el correo. Al
          finalizar el curso, habiendo presentado y aprobado la tesina, se emite el certificado del curso completo. Este
          documento no es un título civil ni un grado universitario.
        </figcaption>
      </figure>
      <p className="mt-4 leading-relaxed">
        <Link to="/curso/$slug" params={{ slug: dia1.slug }} className="text-link underline">
          Día 1. {dia1.titulo}
        </Link>
        , sin cuenta.
      </p>
      <p className="mt-4 leading-relaxed">
        <Link to="/curso/examenes" className="text-link underline">
          Exámenes
        </Link>
        {" · "}
        <Link to="/certificado" className="text-link underline">
          Verificar certificado
        </Link>
      </p>
      <h2 id="lecciones" className="mt-12 text-3xl">
        Días 1 al 10
      </h2>
      <p className="mt-4 leading-relaxed">
        El día 1 se lee sin cuenta. Desde el día 2, la cuenta pide el nombre y el correo.
      </p>
      <ol className="casa-dias" aria-label="Días 1 al 10">
        {escritos.map((d) => (
          <li key={d.slug}>
            <Link to="/curso/$slug" params={{ slug: d.slug }}>
              <b>Día {d.n}</b>
              <span>{d.titulo}</span>
            </Link>
          </li>
        ))}
      </ol>
      <ol className="mt-10 space-y-6">
        {escritos.map((d) => (
          <li key={d.slug} className="border-t border-rule pt-5">
            <p className="kicker">Día {d.n}</p>
            <Link
              to="/curso/$slug"
              params={{ slug: d.slug }}
              className="mt-1 block font-serif text-2xl text-link underline"
            >
              {d.titulo}
            </Link>
            <p className="mt-2 text-sm text-ink-soft">Versículo para memorizar: {d.cita}</p>
          </li>
        ))}
      </ol>
      <h2 id="siguientes" className="mt-12 text-3xl">
        Lo que sigue
      </h2>
      <p className="mt-4 leading-relaxed">
        Los días 11 al 30 están nombrados. Aún no están escritos. Se entregan a su tiempo.
      </p>
      <ol className="mt-8 space-y-4">
        {porEscribir.map((d) => (
          <li key={d.slug} className="border-t border-rule pt-4">
            <p className="kicker">Día {d.n} · aún no escrita</p>
            <p className="mt-1 font-serif text-2xl">{d.titulo}</p>
            <p className="mt-2 text-sm text-ink-soft">{d.cita}</p>
          </li>
        ))}
      </ol>
      <Subir />
    </main>
  );
}
