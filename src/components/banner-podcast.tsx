import { BtnArrow } from "@/components/motif";
import { conVueltaCielo } from "@/lib/volver-revelatio";

const INDICE = "https://revelatio.app/episodios";
/** Felipe es un producto aparte. La puerta es la de RevelatiO; la vuelta, la portada. */
const FELIPE = "https://revelatio.app/companero?voz=1";
/** La portada: el helper de vuelta conserva la ruta, no el ancla. */
const VUELTA = "/";

type Episodio = {
  n: number;
  titulo: string;
  url: string;
  duracion: string;
  publicado: string;
  arte: string;
  sinopsis?: string;
};

/** Catálogo de RevelatiO en la portada, comprobado el 7 de diciembre de 2026. Trece episodios. */
const EPISODIOS: readonly Episodio[] = [
  {
    n: 1,
    titulo: "Pánico profético versus escatología bíblica",
    url: "https://revelatio.app/episodios/panico-profetico-versus-escatologia-biblica",
    duracion: "10:40",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/panico-profetico-versus-escatologia-biblica.webp",
    sinopsis:
      "IA, ovnis, guerra e industria del miedo frente al cumplimiento en Cristo. Cierra con un llamado a apagar el espectáculo apocalíptico.",
  },
  {
    n: 2,
    titulo: "La exclusividad de Cristo como único mediador",
    url: "https://revelatio.app/episodios/la-exclusividad-de-cristo-como-unico-mediador",
    duracion: "14:21",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/la-exclusividad-de-cristo-como-unico-mediador.webp",
    sinopsis:
      "La humanidad se agolpa al borde del abismo cortando lianas. Judas 1:3 y la mediación única de Cristo frente a sistemas iniciáticos.",
  },
  {
    n: 3,
    titulo: "Sola Scriptura frente al esoterismo moderno",
    url: "https://revelatio.app/episodios/sola-scriptura-frente-al-esoterismo-moderno",
    duracion: "12:52",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/sola-scriptura-frente-al-esoterismo-moderno.webp",
    sinopsis:
      "La ruina arqueológica del principio: turistas y saqueadores construyen altares propios con piedras robadas. La evidencia manuscrita invita a leer la Biblia en sus propios términos.",
  },
  {
    n: 4,
    titulo: "¿Autoayuda o saqueo de la Biblia?",
    url: "https://revelatio.app/episodios/autoayuda-o-saqueo-de-la-biblia",
    duracion: "20:06",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/autoayuda-o-saqueo-de-la-biblia.webp",
    sinopsis:
      "Influencers y manuales de aeropuerto citan versículos para validar atracción, tarot o neurociencia popular. El debate pregunta si eso es iluminación o botín de un saqueo.",
  },
  {
    n: 5,
    titulo: "Optimizar el ego o nacer de nuevo",
    url: "https://revelatio.app/episodios/optimizar-el-ego",
    duracion: "27:26",
    publicado: "10 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/optimizar-el-ego.webp",
    sinopsis:
      "Llevamos siglos leyendo manuales para dominar a otros, y hoy leemos otros tantos para dominarnos a nosotros mismos: hábitos, rutinas y técnicas para gestionar el dolor. El debate pone a James Clear, Carnegie y Greene frente a la Escritura y pregunta si todo eso no sirve, al final, para anestesiar una bancarrota que no queremos mirar. La respuesta bíblica no es un yo mejorado, sino un arrepentimiento que humilla y una vida nueva que no fabricamos nosotros.",
  },
  {
    n: 6,
    titulo: "Cuando Dios parece callar",
    url: "https://revelatio.app/episodios/cuando-dios-parece-callar",
    duracion: "21:27",
    publicado: "11 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/cuando-dios-parece-callar.webp",
    sinopsis:
      "Cuando dejamos de oír a Dios, queremos un diagnóstico tan claro como una radiografía, y el alma no funciona así. A partir de los diez obstáculos que describe Charles Stanley, el debate examina con honestidad si lo que nos ensordece es una voluntad que se resiste o una herida que todavía no sana. No se queda en la culpa ni en la terapia: deja abierta la pregunta de cómo vuelve a oír quien se siente lejos.",
  },
  {
    n: 7,
    titulo: "El Kybalión a la luz de la Biblia",
    url: "https://revelatio.app/episodios/kybalion-a-la-luz-de-la-biblia",
    duracion: "21:07",
    publicado: "11 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/kybalion-a-la-luz-de-la-biblia.webp",
    sinopsis:
      "«Lo que decretas se manifiesta», «somos uno con el universo», «la energía que vibras»: son frases que se repiten en las iglesias como si fueran Escritura. El debate las rastrea hasta el hermetismo del Kybalión y las pone al lado del Dios creador y de su gracia. La pregunta que queda es sobre qué cimiento edificamos: una alquimia mental que hay que dominar a solas, o la palabra de Dios, que permanece para siempre.",
  },
  {
    n: 8,
    titulo: "Todo lo puedo, o el que me fortalece",
    url: "https://revelatio.app/episodios/todo-lo-puedo-o-el-que-me-fortalece",
    duracion: "13:05",
    publicado: "18 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/todo-lo-puedo.webp",
    sinopsis:
      "El audio empieza con esa frase, dicha antes de un examen o de firmar un contrato, y la sitúa en Filipenses 4: contentamiento en la escasez y en la abundancia.",
  },
  {
    n: 9,
    titulo: "Planes de bien, o la carta a los desterrados",
    url: "https://revelatio.app/episodios/planes-de-bien-o-la-carta-a-los-desterrados",
    duracion: "16:55",
    publicado: "18 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/planes-de-bien.webp",
    sinopsis:
      "El audio empieza con esa cita enviada en una tarjeta a quien pierde el trabajo o tiene que irse, y la devuelve a la carta a los desterrados.",
  },
  {
    n: 10,
    titulo: "El discernimiento espiritual no es intuición",
    url: "https://revelatio.app/episodios/el-discernimiento-espiritual-no-es-intuicion",
    duracion: "16:35",
    publicado: "25 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/discernimiento.webp",
  },
  {
    n: 11,
    titulo: "La kénosis desde las cadenas de Pablo",
    url: "https://revelatio.app/episodios/la-kenosis-desde-las-cadenas-de-pablo",
    duracion: "19:11",
    publicado: "25 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/kenosis.webp",
  },
  {
    n: 12,
    titulo: "El amor cristiano exige aborrecer el mal",
    url: "https://revelatio.app/episodios/el-amor-cristiano-exige-aborrecer-el-mal",
    duracion: "16:22",
    publicado: "25 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/amor.webp",
  },
  {
    n: 13,
    titulo: "Dios no es una máquina expendedora",
    url: "https://revelatio.app/episodios/dios-no-es-una-maquina-expendedora",
    duracion: "20:38",
    publicado: "26 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/dios-no-es-una-maquina-expendedora.webp",
  },
];

export function BannerPodcast() {
  return (
    <section className="border-b border-rule/30 px-4 py-14 md:py-16" aria-labelledby="podcast">
      <div className="casa-podcast mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
          <div>
            <p className="kicker">Pódcast</p>
            <h2 id="podcast" className="seccion-titulo mt-3">
              Para oír
            </h2>
            <p className="mt-4 max-w-[38em] text-lg leading-relaxed">
              Conversaciones de Alejandro Sirit. El audio y la transcripción van juntos,
              y se escuchan en RevelatiO.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={conVueltaCielo(INDICE, VUELTA)}
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              Oír los episodios
              <BtnArrow />
            </a>
            <a
              href={conVueltaCielo(FELIPE, VUELTA)}
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Hablar con Felipe
            </a>
          </div>
        </div>
        <ol className="mt-8">
          {EPISODIOS.map((ep) => {
            const href = conVueltaCielo(ep.url, VUELTA);
            return (
              <li
                key={ep.n}
                className="grid gap-4 border-t border-rule/40 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-5 sm:py-7 first:sm:pt-0"
              >
                <a href={href} rel="noopener noreferrer" className="block shrink-0 self-start">
                  <img
                    src={ep.arte}
                    alt=""
                    width={208}
                    height={208}
                    className="aspect-square w-full border border-gold/50 object-cover sm:w-[6.5rem]"
                    decoding="async"
                    loading="lazy"
                  />
                </a>
                <div>
                  <p className="kicker">
                    Episodio {ep.n} · {ep.duracion}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug">
                    <a href={href} rel="noopener noreferrer" className="text-link underline">
                      {ep.titulo}
                    </a>
                  </h3>
                  <p className="mt-1 font-sans text-sm text-ink-soft">{ep.publicado}</p>
                  {ep.sinopsis ? (
                    <p className="mt-3 max-w-[42em] leading-relaxed text-ink-soft">{ep.sinopsis}</p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
