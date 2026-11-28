import { createFileRoute, Link } from "@tanstack/react-router";
import { CursoJsonLd } from "@/components/json-ld";
import { Subir } from "@/components/subir";
import { CURSO_NOMBRE, CURSO_PATH, DIAS } from "@/lib/curso";
import { pageHead, tituloSeccion } from "@/lib/seo";

const total = DIAS.length;
const leccionesAbiertas = `${total} lecciones abiertas`;

/** Cifra de la ficha pública. El temario publicado sigue siendo DIAS: no se inventan lecciones. */
const LECCIONES_EN_LA_FICHA = 365;
const MUESTRA_CERTIFICADO = "/brand/certificado-curso-experto-muestra.jpg";

const ENTRADILLA =
  "365 lecciones en total. El primer módulo —días 1 al 30— está abierto, gratis, para leer con la Biblia en la mano.";

const SINOPSIS =
  "Esta escuela camina la Escritura entera con el método V.E.R.D.A.D., no para acumular datos, sino para conocer a Dios, con el texto de la Reina-Valera 1960 en la mano y el capítulo sin recortar. Son trescientas sesenta y cinco lecciones en total; el primer módulo, de los días uno al treinta, está ya abierto y se ofrece gratis a quien quiera entrar por esa puerta. El curso está diseñado a nivel de rigor de un Master of Theology (Th.M.), con la exigencia propia de quien estudia para presentarse aprobado; Cielo Efata, sin embargo, no emite un título civil ni un grado universitario. Quien aprueba el examen de un módulo recibe un certificado tokenizado, con un código único verificable en cieloefata.com/certificado, donde la consulta dice si es válido, a nombre de quién, de qué módulo y en qué fecha, sin mostrar el correo. El certificado del curso completo se entrega solo cuando el alumno ha presentado y aprobado la tesina.";

export const Route = createFileRoute("/curso/")({
  head: () =>
    pageHead({
      path: CURSO_PATH,
      title: tituloSeccion(
        `Curso Experto Bíblico · ${LECCIONES_EN_LA_FICHA} lecciones`,
      ),
      description: `${ENTRADILLA} El curso está diseñado a nivel de rigor de un Master of Theology (Th.M.), con la exigencia propia de quien estudia para presentarse aprobado; Cielo Efata, sin embargo, no emite un título civil ni un grado universitario.`,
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
        description={SINOPSIS}
        path={CURSO_PATH}
        lecciones={DIAS.map((d) => ({
          name: `Día ${d.n}. ${d.titulo}`,
          path: `${CURSO_PATH}/${d.slug}`,
        }))}
      />
      <nav className="casa-anclas" aria-label="En esta sección">
        <a href="#lecciones">{leccionesAbiertas}</a>
        <a href="#aviso">Lección gratis del Día 1</a>
      </nav>
      <header className="casa-hero">
        <div>
          <p className="kicker">Escuela Bíblica Cielo Efata</p>
          <h1 className="mt-3">{CURSO_NOMBRE}</h1>
          <p className="casa-una-linea mt-4">{ENTRADILLA}</p>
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
      <p className="mt-6 text-lg leading-relaxed">{SINOPSIS}</p>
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
          Muestra del certificado de la Escuela Bíblica. El certificado
          auténtico lleva un código único: se escribe en{" "}
          <Link to="/certificado" className="text-link underline">
            cieloefata.com/certificado
          </Link>{" "}
          y la consulta dice si es válido, a nombre de quién, de qué módulo y en
          qué fecha. No muestra el correo. Al coronar el curso, habiendo
          presentado y aprobado la tesina, se emite el certificado del curso
          completo. Este documento no es un título civil ni un grado
          universitario.
        </figcaption>
      </figure>
      <p id="aviso" className="mt-4 leading-relaxed">
        ¿Prefieres empezar por la primera y recibir aviso de las siguientes?{" "}
        <Link to="/gratis" className="text-link underline">
          Lección gratis del Día 1
        </Link>
        .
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
        {leccionesAbiertas}
      </h2>
      <ol className="casa-dias" aria-label={leccionesAbiertas}>
        {DIAS.map((d) => (
          <li key={d.slug}>
            <Link to="/curso/$slug" params={{ slug: d.slug }}>
              <b>Día {d.n}</b>
              <span>{d.titulo}</span>
            </Link>
          </li>
        ))}
      </ol>
      <ol className="mt-10 space-y-6">
        {DIAS.map((d) => (
          <li key={d.slug} className="border-t border-rule pt-5">
            <p className="kicker">Día {d.n}</p>
            <Link
              to="/curso/$slug"
              params={{ slug: d.slug }}
              className="mt-1 block font-serif text-2xl text-link underline"
            >
              {d.titulo}
            </Link>
            <p className="mt-2 text-sm text-ink-soft">
              Versículo para memorizar: {d.cita}
            </p>
          </li>
        ))}
      </ol>
      <Subir />
    </main>
  );
}
