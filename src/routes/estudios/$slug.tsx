import { useEffect, useState } from "react";
import { createFileRoute, notFound, redirect, useRouterState } from "@tanstack/react-router";
import { Aula } from "@/components/aula";
import { CierreAula } from "@/components/cierre-aula";
import { CajaVerdad } from "@/components/caja-verdad";
import { ConLemas } from "@/components/lema";
import { ObraV2Cuerpo } from "@/components/obra-v2";
import { esTratado } from "@/lib/clasificacion";
import { Interlineal } from "@/components/interlineal";
import { LeerCapitulo } from "@/components/leer-capitulo";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/json-ld";
import { migaCasa } from "@/lib/datos-estructurados";
import { fechasArticulo, lineaFechas } from "@/lib/calendario";
import { estudioTienePack } from "@/lib/catalogo";
import { etiquetaEstudio } from "@/lib/etiquetas";
import { descripcionEstudio, llegadaDeHash, pageHead, tituloEstudio, tituloSeccion } from "@/lib/seo";
import { InsigniaTipo } from "@/components/insignia-tipo";
import { SelloVerdad } from "@/components/banner-verdad";

/** Estudios cuyo hilo narrativo sigue de cerca la RVR1960 sin ser cita literal. */
const RELATO_ADAPTADO: Record<string, string> = {
  "viajes-de-pablo": "Relato adaptado de Hechos (RVR1960)",
};

function textoParaOir(parts: string[]) {
  return parts.filter(Boolean).join("\n\n");
}

/** Clases retiradas el 4 oct 2026: cada una va al aula, tratado u obra más cercana (301 también en vercel.json). */
const RETIRADOS: Record<string, string> = {
  "romanos-1": "/estudios/teologia-de-la-cruz",
  "marcos-1": "/estudios/marcos-7",
  "juan-3": "/estudios/romanos-8-17",
  "hechos-2": "/estudios/viajes-de-pablo",
  "juan-1": "/estudios/filipenses-2",
  "romanos-3": "/estudios/teologia-de-la-cruz",
  "2-corintios-5": "/estudios/2-corintios-12",
  "romanos-12": "/estudios/galatas-5",
  "juan-14": "/obras/el-paraclito-eterno",
  "el-paraclito-eterno": "/obras/el-paraclito-eterno",
  "salmo-23": "/estudios/2-corintios-12",
  "genesis-3": "/estudios/santiago-1",
  "salmo-22": "/tratados/isaias-53",
};

export const Route = createFileRoute("/estudios/$slug")({
  beforeLoad: ({ params }) => {
    if (params.slug === "isaias-53") {
      throw redirect({
        to: "/tratados/$slug",
        params: { slug: "isaias-53" },
        statusCode: 308,
      });
    }
    const destino = RETIRADOS[params.slug];
    if (destino) {
      throw redirect({ href: destino, statusCode: 301 });
    }
  },
  component: StudyPage,
  loader: async ({ params }) => {
    const [{ studyBySlug }, { parrafosDe }, { obraV2 }] = await Promise.all([
      import("@/lib/studies-aula"),
      import("@/lib/libros/cargar"),
      import("@/lib/libros/v2"),
    ]);
    const study = studyBySlug(params.slug);
    if (!study || !estudioTienePack(study.slug)) throw notFound();
    const v2 = await obraV2(params.slug);
    const parrafos = v2 ? v2.texto : await parrafosDe(params.slug);
    if (parrafos.length === 0) throw notFound();
    return { study, parrafos, v2 };
  },
  head: ({ loaderData }) => {
    const study = loaderData?.study;
    return pageHead({
      path: `/estudios/${study?.slug ?? ""}`,
      title: study ? tituloEstudio(study) : tituloSeccion("Estudio"),
      description: study ? descripcionEstudio(study) : undefined,
      exact: true,
      index: !study || estudioTienePack(study.slug),
      image: loaderData?.v2?.og ? loaderData.v2.og : study ? `/og/aulas/${study.slug}.jpg` : undefined,
      imageWidth: 1200,
      imageHeight: 630,
    });
  },
});

function StudyPage() {
  const { study, parrafos, v2 } = Route.useLoaderData();
  const cita = useRouterState({ select: (s) => s.location.searchStr });
  const porQuery = new URLSearchParams(cita.startsWith("?") ? cita.slice(1) : cita).get("cita");
  const [porHash, setPorHash] = useState<string | null>(null);
  useEffect(() => {
    setPorHash(llegadaDeHash(window.location.hash));
  }, []);
  const llegada = (porQuery ?? porHash)?.trim() || null;
  const pasaje = llegada || study.ref;
  const fechas = fechasArticulo({
    clase: "estudio",
    slug: study.slug,
    pack: true,
  });

  return (
    <Aula
      oir={textoParaOir([study.title, study.ref, ...parrafos])}
      escritura={study.passage}
      voz={study.voz}
      salir="/estudios"
      titulo={study.title}
      etiqueta={`Oír ${study.title}`}
      pasaje={study.ref}
      slug={study.slug}
      casa="estudio"
    >
      <ArticleJsonLd
        headline={tituloEstudio(study)}
        path={`/estudios/${study.slug}`}
        published={fechas?.published}
        modified={fechas?.modified}
      />
      <BreadcrumbJsonLd
        items={migaCasa(
          { name: "Estudios bíblicos", path: "/estudios" },
          { name: study.title, path: `/estudios/${study.slug}` },
        )}
      />
      <p className="font-sans text-xs tracking-[0.2em] text-gold uppercase">
        {etiquetaEstudio(study.slug)} · {pasaje}
      </p>
      {llegada ? <p className="mt-3 leading-relaxed">Llegaste desde {llegada}.</p> : null}
      {fechas ? <p className="mt-3 font-sans text-sm text-ink-soft">{lineaFechas(fechas)}</p> : null}
      <h1 className="mt-2 text-4xl md:text-5xl">{study.title}</h1>
      <InsigniaTipo slug={study.slug} seccion="estudio" className="mt-3" />
      <SelloVerdad clave={study.ref} />
      {RELATO_ADAPTADO[study.slug] ? (
        <p className="mt-3 font-sans text-sm text-ink-soft">
          <span className="chip">{RELATO_ADAPTADO[study.slug]}</span>
        </p>
      ) : null}
      <p className="mt-6">
        <LeerCapitulo ref={pasaje} desde={`/estudios/${study.slug}`} />
      </p>
      <Interlineal slug={study.slug} />
      <CajaVerdad pasaje={pasaje} desde={`/estudios/${study.slug}`} kind="estudio" />
      {v2 ? (
        <ObraV2Cuerpo obra={v2} tipo={esTratado(study.slug) ? "Tratado" : "Estudio"} />
      ) : (
      <div className="mt-10 space-y-6">
        {parrafos.map((para, i) => (
          <p key={i} className="text-lg leading-relaxed">
            <ConLemas>{para}</ConLemas>
          </p>
        ))}
      </div>
      )}
      <CierreAula
        kind="estudio"
        pasaje={study.ref}
        slug={study.slug}
        desde={`/estudios/${study.slug}`}
      />
    </Aula>
  );
}
