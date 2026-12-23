import { createFileRoute, Link } from "@tanstack/react-router";
import { BreadcrumbJsonLd, CursoJsonLd, FaqJsonLd } from "@/components/json-ld";
import { Subir } from "@/components/subir";
import { CURSO_NOMBRE, CURSO_PATH, DIAS } from "@/lib/curso";
import { FAQ_CURSO } from "@/lib/curso/faq";
import { faqLd, migaCasa } from "@/lib/datos-estructurados";
import {
  CURSO_CUENTA,
  CURSO_DESCRIPCION,
  CURSO_LEAD,
  CURSO_RITMO,
  CURSO_TITULO,
} from "@/lib/curso/acceso";
import { pageHead, tituloSeccion } from "@/lib/seo";

const dia1 = DIAS[0];
const MUESTRA_CERTIFICADO = "/brand/certificado-curso-experto-muestra.jpg";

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
        lecciones={DIAS.map((d) => ({
          name: `Día ${d.n}. ${d.titulo}`,
          path: `${CURSO_PATH}/${d.slug}`,
        }))}
      />
      <BreadcrumbJsonLd items={migaCasa({ name: CURSO_NOMBRE, path: CURSO_PATH })} />
      <FaqJsonLd data={faqLd(FAQ_CURSO)} />
      <nav className="casa-anclas" aria-label="En esta sección">
        <a href="#lecciones">Módulo uno</a>
        <a href="#dia-1">Día 1</a>
      </nav>
      <header className="casa-hero">
        <div>
          <p className="kicker">Escuela Bíblica Cielo Efata</p>
          <h1 className="mt-3">{CURSO_NOMBRE}</h1>
          <p className="casa-una-linea mt-4">{CURSO_LEAD}</p>
          <p className="kicker mt-4">Dr. (h. c.) Alejandro Sirit</p>
        </div>
        <img src="/brand/seal-full.webp" alt="" width={120} height={120} className="casa-sello" />
      </header>
      <p className="mt-6 text-lg leading-relaxed">{CURSO_RITMO}</p>
      <p className="mt-4 leading-relaxed">{CURSO_CUENTA}</p>
      <p className="mt-6 text-lg leading-relaxed">{RIGOR}</p>
      <section id="preguntas" className="mt-12" aria-label="Preguntas sobre el curso">
        <h2 className="text-3xl">Preguntas sobre el curso</h2>
        <div className="mt-6 space-y-6">
          {FAQ_CURSO.map((f) => (
            <div key={f.q}>
              <h3 className="font-serif text-2xl">{f.q}</h3>
              <p className="mt-2 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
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
          Muestra del certificado de la Escuela Bíblica. El certificado auténtico lleva un código
          único: se escribe en{" "}
          <Link to="/certificado" className="text-link underline">
            cieloefata.com/certificado
          </Link>{" "}
          y la consulta dice si es válido, a nombre de quién, de qué módulo y en qué fecha. No
          muestra el correo. Al coronar el curso, habiendo presentado y aprobado la tesina, se
          emite el certificado del curso completo. Este documento no es un título civil ni un grado
          universitario.
        </figcaption>
      </figure>
      <p className="mt-6 text-lg leading-relaxed">
        Cada día trae su repaso, preguntas, una sección «Para el púlpito» y un versículo para
        memorizar. Texto bíblico: Reina-Valera 1960.
      </p>
      <p id="dia-1" className="mt-4 leading-relaxed">
        <Link to="/curso/$slug" params={{ slug: dia1.slug }} className="text-link underline">
          Día 1. {dia1.titulo}
        </Link>
        , sin cuenta.
      </p>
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
        Módulo uno
      </h2>
      <p className="mt-4 leading-relaxed">
        El día 1 se lee sin cuenta. Desde el día 2, la cuenta pide el nombre y el correo.
      </p>
      <ol className="casa-dias" aria-label="Días del módulo uno">
        {DIAS.filter((d) => d.n <= 30).map((d) => (
          <li key={d.slug}>
            <Link to="/curso/$slug" params={{ slug: d.slug }}>
              <b>Día {d.n}</b>
              <span>{d.titulo}</span>
            </Link>
          </li>
        ))}
      </ol>
      <h2 id="modulo-dos" className="mt-12 text-3xl">
        Módulo dos · Lenguas bíblicas: hebreo
      </h2>
      <p className="mt-4 leading-relaxed">
        Vocales masoréticas, sílaba, acento, sustantivo, constructo, pronombres, sufijos, raíz trilítera y perfecto qal.
      </p>
      <ol className="casa-dias" aria-label="Días del módulo dos">
        {DIAS.filter((d) => d.n >= 31).map((d) => (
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
            <p className="mt-2 text-sm text-ink-soft">Versículo para memorizar: {d.cita}</p>
          </li>
        ))}
      </ol>
      <Subir />
    </main>
  );
}
