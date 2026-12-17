import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Adquirir } from "@/components/adquirir";
import { Cite } from "@/components/cite";
import { ContinuacionEstudio } from "@/components/continuacion-estudio";
import { BookJsonLd, BreadcrumbJsonLd } from "@/components/json-ld";
import { afinesDeObra } from "@/lib/continuacion-estudio";
import { migaCasa } from "@/lib/datos-estructurados";
import { ConLemas } from "@/components/lema";
import { LeerCapitulo } from "@/components/leer-capitulo";
import { BtnArrow } from "@/components/motif";
import { SinopsisTapa } from "@/components/sinopsis-tapa";
import { Volver } from "@/components/volver";
import {
  obraBySlug,
  obras,
  obraVecina,
  qrRevelatioPath,
  ROMANO,
  tapaPath,
  urlRevelatioLibro,
} from "@/lib/content";
import { primerasPaginas } from "@/lib/muestras";
import { amazonDp, whatsappTomo } from "@/lib/amazon";
import { Compartir } from "@/components/compartir";
import { Subir } from "@/components/subir";
import { pageHead, tituloObra } from "@/lib/seo";
import { indiceEstudio } from "@/lib/estudios-indice";
import { indiceTratado } from "@/lib/tratados-indice";

export const Route = createFileRoute("/obras/$slug")({
  component: ObraPage,
  loader: ({ params }) => {
    const obra = obraBySlug(params.slug);
    if (!obra) throw notFound();
    return { obra };
  },
  head: ({ loaderData }) => {
    const obra = loaderData?.obra;
    return pageHead({
      path: `/obras/${obra?.slug ?? ""}`,
      title: obra?.seoTitle ?? tituloObra("Obra"),
      description: obra?.seoDescription,
      exact: Boolean(obra?.seoDescription),
      image: obra ? tapaPath(obra.slug) : undefined,
      imageWidth: 900,
      imageHeight: 1350,
    });
  },
});

export function ObraPage() {
  const { obra } = Route.useLoaderData();
  const study = obra.studySlug ? indiceEstudio(obra.studySlug) : undefined;
  const tratado = obra.tratadoSlug
    ? indiceTratado(obra.tratadoSlug)
    : undefined;
  const enOrden = obras.some((o) => o.slug === obra.slug);
  const { prev, next } = enOrden ? obraVecina(obra.lectura) : { prev: undefined, next: undefined };
  const lecturaDe = obras.length;
  const muestra = primerasPaginas(obra);

  return (
    <main className="casa-libros">
      <BookJsonLd slug={obra.slug} />
      <BreadcrumbJsonLd
        items={migaCasa(
          { name: "Los libros de Cielo Efata", path: "/obras" },
          { name: obra.title, path: `/obras/${obra.slug}` },
        )}
      />
      <Volver />
      <nav className="casa-anclas" aria-label="En este libro">
        {enOrden ? <a href="#orden">Orden de lectura</a> : null}
        {muestra.length ? <a href="#sobre">Sobre este libro</a> : null}
        <a href="#obtener">Cómo obtenerlo</a>
      </nav>
      {enOrden ? (
        <nav className="casa-riel" aria-label="Orden de lectura">
          {obras.map((o) => (
            <Link
              key={o.slug}
              to="/obras/$slug"
              params={{ slug: o.slug }}
              aria-current={o.slug === obra.slug ? true : undefined}
            >
              {ROMANO[o.lectura]}
              <span className="sr-only">. {o.title}</span>
            </Link>
          ))}
        </nav>
      ) : null}
      <div className="casa-ficha mt-8">
        <figure className="m-0">
          <SinopsisTapa obra={obra} size="lg" priority />
          <figcaption className="sr-only">
            {obra.pasaje
              ? `Tapa de ${obra.title}. Se lee junto a ${obra.pasaje}.`
              : `Tapa de ${obra.title}.`}
          </figcaption>
        </figure>
        <div>
          {enOrden ? (
            <p className="casa-romano">
              {ROMANO[obra.lectura]}
              <span className="sr-only"> de {ROMANO[lecturaDe]}. Lectura {ROMANO[obra.lectura]} de {ROMANO[lecturaDe]}</span>
            </p>
          ) : obra.numeroSerieAmazon ? (
            <p className="font-sans text-xs tracking-[0.2em] text-gold uppercase">
              Serie Cielo Efata · nº {obra.numeroSerieAmazon}
            </p>
          ) : null}
          <h1 className="mt-3">
            {obra.title}
          </h1>
          {obra.subtitulo ? (
            <p className="casa-una-linea mt-3">
              {obra.subtitulo}
            </p>
          ) : null}
          <p className="kicker mt-4">Alejandro Sirit · Editorial Cielo Efata</p>
          {obra.pasaje ? (
            <p className="mt-2 font-sans text-sm tracking-wide text-ink-soft">
              Capítulo ancla: {obra.pasaje}
            </p>
          ) : null}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {obra.asinEbook && !obra.sinAmazon ? (
              <a
                href={amazonDp(obra.asinEbook)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Leer en Kindle
              </a>
            ) : null}
            <a
              href={whatsappTomo(obra.title)}
              target="_blank"
              rel="noopener noreferrer"
              className={obra.asinEbook && !obra.sinAmazon ? "btn btn-ghost" : "btn btn-wa"}
            >
              Pedir por WhatsApp
            </a>
            <Compartir
              titulo={obra.title}
              pasaje={obra.pasaje}
              ruta={`/obras/${obra.slug}`}
              className="btn btn-ghost"
            />
            <a href="#obtener" className="btn btn-ghost">
              {obra.sinAmazon ? "Cómo obtenerlo" : "Más formatos"}
            </a>
          </div>
          <p className="mt-3 font-sans text-xs text-ink-soft">
            Te respondemos personalmente. El mensaje ya lleva el título del
            libro.
          </p>
        </div>
      </div>

      <p className="mt-10 text-lg leading-relaxed">
        <ConLemas>{obra.line}</ConLemas>
      </p>
      {obra.significado ? (
        <section className="mt-10" aria-label="Qué significa el título">
          <h2 className="font-serif text-3xl">Qué significa</h2>
          <p className="mt-4 text-lg leading-relaxed">{obra.significado}</p>
          {obra.puentes?.length ? (
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
              {obra.puentes.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="text-link underline">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}
      {obra.slug === "norma-normans-non-normata" ? (
        <ContinuacionEstudio afines={afinesDeObra(obra.slug)} />
      ) : null}
      {obra.thesis ? (
        <p className="casa-tesis">
          <ConLemas>{obra.thesis}</ConLemas>
        </p>
      ) : null}
      {obra.ref ? (
        <p className="casa-verso mt-3 font-sans text-sm tracking-wide">
          <Cite>{obra.ref}</Cite>
        </p>
      ) : null}

      {enOrden ? (
        <>
          <h2 id="orden" className="mt-12 font-serif text-3xl">Orden de lectura</h2>
          <p className="mt-4 leading-relaxed">
            Este es el libro {ROMANO[obra.lectura]} en el orden de lectura sugerido
            (que no es el de publicación). Se empieza por Pórtico a la Escritura, y
            en Éfata se aprende a leer el capítulo entero antes de hablar. Cada
            libro se lee junto al capítulo de la Biblia en que se apoya.
          </p>
          <ol className="mt-5 space-y-2">
            {obras.map((o) => (
              <li
                key={o.slug}
                className={o.slug === obra.slug ? "text-ink" : "text-ink-soft"}
              >
                <Link
                  to="/obras/$slug"
                  params={{ slug: o.slug }}
                  className="hover:text-gold"
                >
                  {ROMANO[o.lectura]}. {o.title}
                  {o.slug === obra.slug ? " · este libro" : ""}
                </Link>
              </li>
            ))}
          </ol>
        </>
      ) : null}

      {muestra.length ? (
        <>
          <h2 id="sobre" className="mt-12 font-serif text-3xl">Sobre este libro</h2>
          {muestra.map((p) => (
            <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed">
              <ConLemas>{p}</ConLemas>
            </p>
          ))}
        </>
      ) : null}

      <h2 id="obtener" className="mt-12 scroll-mt-24 font-serif text-3xl">
        Cómo obtenerlo
      </h2>
      <p className="mt-4 leading-relaxed">
        {obra.sinAmazon
          ? "Para solicitar este libro, escríbenos por WhatsApp y te responderemos personalmente."
          : "Puedes adquirir este libro en Amazon o solicitarlo por WhatsApp. En Venezuela también puedes pedir la colección impresa."}
      </p>
      <Adquirir
        title={obra.title}
        amazonTitle={obra.amazonTitle}
        slug={obra.slug}
        asinEbook={obra.asinEbook}
        isbnPrint={obra.isbnPrint}
        asinPrint={obra.asinPrint}
        sinAmazon={obra.sinAmazon}
        pack
      />

      {obra.revelatio ? (
        <aside
          className="mt-10 flex items-center gap-5 border border-rule p-5"
          aria-label="Estudiar el libro en RevelatiO"
        >
          <div className="flex-1">
            <p className="font-serif text-xl leading-snug">
              Estudia cada capítulo de este libro con IA en RevelatiO
            </p>
            <a
              href={urlRevelatioLibro(obra.revelatioSlug ?? obra.slug)}
              target="_blank"
              rel="noopener"
              className="btn btn-gold mt-4"
            >
              Abrir {obra.title} en RevelatiO
              <BtnArrow />
            </a>
          </div>
          <img
            src={qrRevelatioPath(obra.revelatioSlug ?? obra.slug)}
            alt={`Código QR de ${obra.title} en RevelatiO`}
            width={88}
            height={88}
            loading="lazy"
            className="hidden shrink-0 bg-white p-1 sm:block"
          />
        </aside>
      ) : null}

      {obra.studyNote ? (
        <p className="mt-8 leading-relaxed text-ink-soft">{obra.studyNote}</p>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {study ? (
          <Link
            to="/estudios/$slug"
            params={{ slug: study.slug }}
            className="btn btn-gold"
          >
            Escudriñar el estudio
            <span className="sr-only"> de {study.title}</span>
            <BtnArrow />
          </Link>
        ) : null}
        {tratado ? (
          <Link
            to="/tratados/$slug"
            params={{ slug: tratado.slug }}
            className="btn btn-gold"
          >
            Leer el tratado relacionado
            <BtnArrow />
          </Link>
        ) : null}
        {obra.pasaje ? (
          <LeerCapitulo
            ref={obra.pasaje}
            desde={`/obras/${obra.slug}`}
            companeros={[study?.ref, tratado?.ref]}
          />
        ) : null}
        {obra.crisol ? (
          <Link to="/crisol" className="btn btn-ghost">
            C.R.I.S.O.L.
          </Link>
        ) : null}
      </div>

      {enOrden ? (
        <nav
          className="mt-14 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:justify-between"
          aria-label="Orden de lectura"
        >
          {prev ? (
            <Link
              to="/obras/$slug"
              params={{ slug: prev.slug }}
              className="text-link underline"
            >
              Anterior: {ROMANO[prev.lectura]}. {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/obras/$slug"
              params={{ slug: next.slug }}
              className="text-link underline"
            >
              Siguiente: {ROMANO[next.lectura]}. {next.title}
            </Link>
          ) : null}
        </nav>
      ) : null}
      <p className="mt-6 font-sans text-sm">
        <Link
          to="/obras"
          hash={enOrden ? `lectura-${obra.lectura}` : "fuera"}
          className="text-link underline"
        >
          Volver al catálogo
        </Link>
      </p>
      <Subir />
    </main>
  );
}
