/**
 * Feed RSS 2.0 del podcast Cielo Efata.
 *
 * Fuentes de audio, comprobadas el 1 de enero de 2027:
 * - «Para oír» no publica MP3. Cada episodio de revelatio.app/episodios
 *   enlaza un M4A público (HTTP 200, audio/mp4, Content-Length real).
 *   La duración sale del átomo mvhd.
 * - El día 1 del curso es el único MP3 abierto (audio/mpeg, cabecera Xing).
 * - Los días 2 a 30 también responden 200 en el Blob, pero la casa los
 *   cierra tras el registro. No entran en este feed.
 * - /podcast lista lecturas futuras sin archivo de audio. No se inventan URL.
 *
 * El correo del propietario lo confirmó Alejandro: info@xtrametrik.com.
 * Apple y YouTube envían la verificación de propiedad a itunes:email.
 */

export const FEED_URL = "https://www.cieloefata.com/podcast.xml";
export const FEED_PATH = "/podcast.xml";
export const FEED_TITLE = "Podcast Cielo Efata";
export const COVER_PATH = "/images/podcast-cover.jpg";
export const COVER_URL = "https://www.cieloefata.com/images/podcast-cover.jpg";
export const CURSO_DIA_1 = "https://www.cieloefata.com/curso/dia-1";
export const SHOW_URL = "https://www.cieloefata.com/podcast";
/** Correo confirmado por Alejandro Sirit para la verificación del feed. */
export const OWNER_EMAIL = "info@xtrametrik.com";

/** Fecha de armado del feed. Caracas, sin horario de verano. */
export const FEED_LAST_BUILD = "Fri, 01 Jan 2027 12:00:00 -0400";

const CTA =
  "La primera lección del Curso Experto Bíblico está abierta, sin cuenta, en https://www.cieloefata.com/curso/dia-1.";

export const CANAL_DESCRIPCION =
  "Conversaciones de Alejandro Sirit sobre la Escritura. Cada episodio oye el pasaje en su capítulo, con la Reina-Valera 1960, y examina lo que el texto afirma. El audio de estas conversaciones está publicado en RevelatiO. Se añade, como muestra, la primera lección del Curso Experto Bíblico, que permanece abierta.";

export type EpisodioFeed = {
  /** Identificador estable. No es una URL. */
  id: string;
  titulo: string;
  /** Prosa del episodio, sin el llamado al día 1: ese cierre lo añade el feed. */
  texto: string;
  enlace: string;
  audio: string;
  bytes: number;
  /** Duración redondeada al segundo, medida del archivo. */
  segundos: number;
  mime: "audio/x-m4a" | "audio/mpeg";
  /** YYYY-MM-DD, huso de publicación America/Caracas. */
  publicado: string;
  /** Hora local, para ordenar los episodios del mismo día. */
  hora: number;
  tipo: "full" | "bonus";
};

const AUDIO = "https://revelatio.app/audio/episodios";
const PAGINA = "https://revelatio.app/episodios";

export const EPISODIOS: readonly EpisodioFeed[] = [
  {
    id: "tag:cieloefata.com,2027:episodio:la-trampa-de-decretar-en-ano-nuevo",
    titulo: "La trampa de decretar en Año Nuevo",
    texto: "Dos voces debaten los decretos y rituales cristianos de fin de año frente a la fidelidad bíblica: a partir de Mateo 7:7, explican que pedir a Dios exige someterse a su voluntad, reconocer el pecado, arrepentirse y perseverar.",
    enlace: `${PAGINA}/la-trampa-de-decretar-en-ano-nuevo`,
    audio: `${AUDIO}/la-trampa-de-decretar-en-ano-nuevo.m4a`,
    bytes: 17227986,
    segundos: 1364,
    mime: "audio/x-m4a",
    publicado: "2027-01-01",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:gracia-barata-o-santidad-innegociable",
    titulo: "Gracia barata o santidad innegociable",
    texto: "Ante la desinformación y el relativismo moral, dos voces discuten si la gracia de Dios tolera la fragilidad humana o transforma al creyente para vivir en santidad, y cierran con siete pasos prácticos centrados en la Escritura, la oración, congregarse y mirar a Cristo.",
    enlace: `${PAGINA}/gracia-barata-o-santidad-innegociable`,
    audio: `${AUDIO}/gracia-barata-o-santidad-innegociable.m4a`,
    bytes: 13638292,
    segundos: 1075,
    mime: "audio/x-m4a",
    publicado: "2026-12-29",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:job-dilema-de-la-restitucion",
    titulo: "El dilema de la restitución: el gran cierre de Job",
    texto: "El cierre pregunta qué significa la restitución de Job. La conversación rechaza que Dios le esté pagando una deuda, y presenta el doble como gracia y como la presencia de Dios, que es más que una explicación.",
    enlace: `${PAGINA}/job-dilema-de-la-restitucion`,
    audio: `${AUDIO}/job-dilema-de-la-restitucion.m4a`,
    bytes: 24655323,
    segundos: 1482,
    mime: "audio/x-m4a",
    publicado: "2026-12-24",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:job-behemot-y-leviatan",
    titulo: "Behemot y Leviatán: el debate ante el torbellino",
    texto: "Desde la imagen de una barca dentro de un huracán, la conversación llega a los capítulos 40 y 41, donde Dios responde desde el torbellino y habla de Behemot y Leviatán. El debate deja el misterio abierto y afirma que el sufrimiento no escapa del gobierno de Dios.",
    enlace: `${PAGINA}/job-behemot-y-leviatan`,
    audio: `${AUDIO}/job-behemot-y-leviatan.m4a`,
    bytes: 22724158,
    segundos: 1316,
    mime: "audio/x-m4a",
    publicado: "2026-12-24",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:job-prologo-celestial",
    titulo: "El prólogo celestial de Job",
    texto: "El debate entra en los capítulos 1 y 2, el prólogo celestial. Una voz lee esa escena como demostración de la soberanía de Dios, que pone límites al mal. La otra la lee como la vindicación del carácter de Dios frente a la acusación de que nadie lo ama sin interés.",
    enlace: `${PAGINA}/job-prologo-celestial`,
    audio: `${AUDIO}/job-prologo-celestial.m4a`,
    bytes: 14683947,
    segundos: 854,
    mime: "audio/x-m4a",
    publicado: "2026-12-24",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:job-yo-se-que-mi-redentor-vive",
    titulo: "Yo sé que mi Redentor vive: Job y el cuidado del que sufre",
    texto: "La conversación pregunta cómo acompañar al que sufre. Una voz sostiene que el clamor de Job por un goel, un redentor, halla su respuesta en Cristo, el Siervo sufriente. La otra advierte que apresurar esa respuesta puede repetir el error de los amigos, y defiende los siete días de silencio (Job 2:13) y el derecho al lamento. Concluyen que la verdad de la cruz y la compasión que se sienta en el polvo deben ir juntas.",
    enlace: `${PAGINA}/job-yo-se-que-mi-redentor-vive`,
    audio: `${AUDIO}/job-yo-se-que-mi-redentor-vive.m4a`,
    bytes: 20342366,
    segundos: 1187,
    mime: "audio/x-m4a",
    publicado: "2026-12-24",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:job-cuando-dios-no-da-explicaciones",
    titulo: "Cuando Dios no da explicaciones: el misterio de Job",
    texto: "El debate recorre los capítulos 3 al 42: la teología de la retribución de Elifaz, Bildad y Zofar, el lamento de Job y su clamor por un mediador, los discursos de Eliú y la respuesta de Dios desde el torbellino. Una voz lee el libro como un proceso pedagógico que culmina en la intercesión de Job por sus amigos; la otra, como el derrumbe de toda teología humana ante la majestad de Dios. Las dos rechazan la idea de un Dios «máquina expendedora».",
    enlace: `${PAGINA}/job-cuando-dios-no-da-explicaciones`,
    audio: `${AUDIO}/job-cuando-dios-no-da-explicaciones.m4a`,
    bytes: 20816016,
    segundos: 1214,
    mime: "audio/x-m4a",
    publicado: "2026-12-24",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:job-soberania-o-crisol",
    titulo: "¿Soberanía o crisol? El evangelio acomodado frente a Job",
    texto: "Dos voces debaten si el sufrimiento de Job es ante todo una demostración de la soberanía de Dios, que llama a adorar sin exigir explicaciones, o un crisol de disciplina paternal que refina la fe. En el camino aparecen el silencio de Dios, la Palabra atesorada más que el pan (Job 23:12) y la cruz. Ambas coinciden en rechazar la fe condicionada que solo ama a Dios mientras Él da.",
    enlace: `${PAGINA}/job-soberania-o-crisol`,
    audio: `${AUDIO}/job-soberania-o-crisol.m4a`,
    bytes: 17629687,
    segundos: 1042,
    mime: "audio/x-m4a",
    publicado: "2026-12-24",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:dios-no-es-dios-de-confusion",
    titulo: "Dios no es Dios de confusión",
    texto: "Traza la línea entre la obra genuina del Espíritu y el espectáculo emocional o la manipulación humana, anclada en 1 Corintios 14:33: «Dios no es Dios de confusión, sino de paz». El fruto del Espíritu incluye el dominio propio, y la prueba es hacia dónde apunta un ministerio: a Cristo o al líder.",
    enlace: `${PAGINA}/dios-no-es-dios-de-confusion`,
    audio: `${AUDIO}/dios-no-es-dios-de-confusion.m4a`,
    bytes: 15401741,
    segundos: 1213,
    mime: "audio/x-m4a",
    publicado: "2026-12-19",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:predicar-el-texto-o-cuidar-el-cristal",
    titulo: "¿Predicar el texto o cuidar el cristal?",
    texto: "Examina la tentación de suavizar la Escritura para no herir, y defiende una predicación fiel aunque incomode. Queda la palabra pastoral de sembrar el evangelio de Dios con el texto fiel y dejar en Él el crecimiento.",
    enlace: `${PAGINA}/predicar-el-texto-o-cuidar-el-cristal`,
    audio: `${AUDIO}/predicar-el-texto-o-cuidar-el-cristal.m4a`,
    bytes: 10688619,
    segundos: 848,
    mime: "audio/x-m4a",
    publicado: "2026-12-11",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:traducciones-new-age-que-diluyen-la-teologia",
    titulo: "Traducciones new age que diluyen la teología",
    texto: "Hay traducciones que cambian el peso de las palabras y dejan la teología más blanda de lo que el texto dijo. Esta conversación distingue ese suavizado de una traducción fiel.",
    enlace: `${PAGINA}/traducciones-new-age-que-diluyen-la-teologia`,
    audio: `${AUDIO}/traducciones-new-age-que-diluyen-la-teologia.m4a`,
    bytes: 8496663,
    segundos: 675,
    mime: "audio/x-m4a",
    publicado: "2026-12-11",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:confias-en-el-texto-que-tienes",
    titulo: "¿Confías en el texto que tienes?",
    texto: "Recorre el camino desde el texto masorético y los manuscritos griegos hasta la traducción moderna, y pregunta si el texto que se abre en casa es el que fue entregado.",
    enlace: `${PAGINA}/confias-en-el-texto-que-tienes`,
    audio: `${AUDIO}/confias-en-el-texto-que-tienes.m4a`,
    bytes: 9676191,
    segundos: 772,
    mime: "audio/x-m4a",
    publicado: "2026-12-11",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:te-quieren-o-solo-te-necesitan",
    titulo: "¿Te quieren o solo te necesitan?",
    texto: "Hay un amor que cobra cada favor y otro, el ágape, que busca el bien del otro sin esperar pago. Amar así no obliga a soportar la manipulación, porque Proverbios 4:23 manda guardar el corazón. El modelo es Cristo.",
    enlace: `${PAGINA}/te-quieren-o-solo-te-necesitan`,
    audio: `${AUDIO}/te-quieren-o-solo-te-necesitan.m4a`,
    bytes: 14309063,
    segundos: 1143,
    mime: "audio/x-m4a",
    publicado: "2026-12-11",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:panico-profetico-versus-escatologia-biblica",
    titulo: "Pánico profético versus escatología bíblica",
    texto: "Cuarta conversación de la serie. Distingue el pánico que se alimenta de rumores y de espectáculo, de la escatología que la Escritura enseña: el cumplimiento en Cristo y la gloria que pertenece solo a Dios. El texto manda; el estudio se sujeta al pasaje.",
    enlace: `${PAGINA}/panico-profetico-versus-escatologia-biblica`,
    audio: `${AUDIO}/panico-profetico-versus-escatologia-biblica.m4a`,
    bytes: 8063569,
    segundos: 640,
    mime: "audio/x-m4a",
    publicado: "2026-12-07",
    hora: 11,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:la-exclusividad-de-cristo-como-unico-mediador",
    titulo: "La exclusividad de Cristo como único mediador",
    texto: "Tercera conversación de la serie. Confiesa a Jesucristo como único mediador entre Dios y los hombres, y examina la tentación de tejer otros puentes. Judas 1:3 encarga contender ardientemente por la fe que ha sido una vez dada a los santos.",
    enlace: `${PAGINA}/la-exclusividad-de-cristo-como-unico-mediador`,
    audio: `${AUDIO}/la-exclusividad-de-cristo-como-unico-mediador.m4a`,
    bytes: 10848520,
    segundos: 861,
    mime: "audio/x-m4a",
    publicado: "2026-12-07",
    hora: 10,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:sola-scriptura-frente-al-esoterismo-moderno",
    titulo: "Sola Scriptura frente al esoterismo moderno",
    texto: "Segunda conversación de la serie. Pone Sola Scriptura frente al esoterismo que toma piedras de la Escritura para levantar altares propios. La invitación es leer la Biblia en sus propios términos, con el capítulo abierto.",
    enlace: `${PAGINA}/sola-scriptura-frente-al-esoterismo-moderno`,
    audio: `${AUDIO}/sola-scriptura-frente-al-esoterismo-moderno.m4a`,
    bytes: 9706724,
    segundos: 772,
    mime: "audio/x-m4a",
    publicado: "2026-12-07",
    hora: 9,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:autoayuda-o-saqueo-de-la-biblia",
    titulo: "¿Autoayuda o saqueo de la Biblia?",
    texto: "Primera conversación de la serie. Examina el uso de versículos sueltos para justificar una filosofía de moda, y pregunta si eso ilumina el pasaje o lo saca de la casa donde Dios lo puso.",
    enlace: `${PAGINA}/autoayuda-o-saqueo-de-la-biblia`,
    audio: `${AUDIO}/autoayuda-o-saqueo-de-la-biblia.m4a`,
    bytes: 15192390,
    segundos: 1206,
    mime: "audio/x-m4a",
    publicado: "2026-12-07",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:mapa-teologico-de-las-epistolas-paulinas",
    titulo: "Mapa teológico de las epístolas paulinas",
    texto: "Recorre las cartas de Pablo y presenta la gracia como centro de su mensaje (Efesios 2:8). El mapa apunta a la obra de Cristo.",
    enlace: `${PAGINA}/mapa-teologico-de-las-epistolas-paulinas`,
    audio: `${AUDIO}/mapa-teologico-de-las-epistolas-paulinas.m4a`,
    bytes: 15646889,
    segundos: 1250,
    mime: "audio/x-m4a",
    publicado: "2026-12-07",
    hora: 8,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:las-setenta-semanas-de-daniel-a-debate",
    titulo: "Las setenta semanas de Daniel a debate",
    texto: "Sobre Daniel 9, una postura lee las setenta semanas como calendario literal y deja futura la semana setenta para Israel. La otra ve en Daniel 9:24 un cumplimiento unificado en Cristo. El debate advierte contra la especulación basada en el miedo.",
    enlace: `${PAGINA}/las-setenta-semanas-de-daniel-a-debate`,
    audio: `${AUDIO}/las-setenta-semanas-de-daniel-a-debate.m4a`,
    bytes: 21195115,
    segundos: 1686,
    mime: "audio/x-m4a",
    publicado: "2026-12-05",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:por-que-se-excluyeron-los-libros-apocrifos",
    titulo: "Por qué se excluyeron los libros apócrifos",
    texto: "A partir de textos como 1 Enoc, el debate pregunta por qué esos libros no están en la Biblia de hoy. Una voz apela al canon hebreo y a los criterios de canonicidad; la otra subraya que Judas cita a Enoc como profecía. Reconocer la complejidad del proceso no amenaza la fe.",
    enlace: `${PAGINA}/por-que-se-excluyeron-los-libros-apocrifos`,
    audio: `${AUDIO}/por-que-se-excluyeron-los-libros-apocrifos.m4a`,
    bytes: 16830909,
    segundos: 1338,
    mime: "audio/x-m4a",
    publicado: "2026-12-05",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:daniel-enoc-y-el-hijo-del-hombre",
    titulo: "Daniel, Enoc y el Hijo del Hombre",
    texto: "Pregunta si la apocalíptica de Daniel se distingue por su sobriedad y su confianza en la soberanía de Dios sobre la historia, o si es inseparable de escritos como 1 Enoc. El Hijo del hombre de Daniel 7 es el título que Jesús se aplicó a sí mismo.",
    enlace: `${PAGINA}/daniel-enoc-y-el-hijo-del-hombre`,
    audio: `${AUDIO}/daniel-enoc-y-el-hijo-del-hombre.m4a`,
    bytes: 29431268,
    segundos: 1279,
    mime: "audio/x-m4a",
    publicado: "2026-12-05",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:las-fronteras-del-canon",
    titulo: "Las fronteras del canon",
    texto: "Recorre cómo se formó la frontera de los 66 libros: el canon hebreo, la cita de Enoc en Judas y los criterios con que la iglesia reconoció los escritos apostólicos. Explorar esos bordes muestra cómo la iglesia discernió la voz de su Creador. Sola Scriptura sigue siendo la regla de la fe.",
    enlace: `${PAGINA}/las-fronteras-del-canon`,
    audio: `${AUDIO}/episodio-10-es.m4a`,
    bytes: 31575881,
    segundos: 1364,
    mime: "audio/x-m4a",
    publicado: "2026-12-05",
    hora: 9,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:dios-no-es-una-maquina-expendedora",
    titulo: "Dios no es una máquina expendedora",
    texto: "Dios no entrega bienes a cambio de una fórmula. Esta conversación vuelve la oración y la providencia al Dios que ha hablado en la Escritura, no a un mecanismo que el hombre acciona.",
    enlace: `${PAGINA}/dios-no-es-una-maquina-expendedora`,
    audio: `${AUDIO}/dios-no-es-una-maquina-expendedora.m4a`,
    bytes: 29581128,
    segundos: 1263,
    mime: "audio/x-m4a",
    publicado: "2026-11-26",
    hora: 10,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:el-amor-cristiano-exige-aborrecer-el-mal",
    titulo: "El amor cristiano exige aborrecer el mal",
    texto: "El amor cristiano, según la Escritura, no consiente el mal ni lo llama bien. Esta conversación oye esa exigencia en su capítulo, sin volverla consigna.",
    enlace: `${PAGINA}/el-amor-cristiano-exige-aborrecer-el-mal`,
    audio: `${AUDIO}/amor.m4a`,
    bytes: 22712590,
    segundos: 1008,
    mime: "audio/x-m4a",
    publicado: "2026-11-25",
    hora: 12,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:la-kenosis-desde-las-cadenas-de-pablo",
    titulo: "La kénosis desde las cadenas de Pablo",
    texto: "La kénosis se oye desde las cadenas de Pablo. El himno de Filipenses 2 no es un método para adelantarse: el Hijo se humilló, y la exaltación pertenece al Padre.",
    enlace: `${PAGINA}/la-kenosis-desde-las-cadenas-de-pablo`,
    audio: `${AUDIO}/kenosis.m4a`,
    bytes: 26083269,
    segundos: 1152,
    mime: "audio/x-m4a",
    publicado: "2026-11-25",
    hora: 11,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:el-discernimiento-espiritual-no-es-intuicion",
    titulo: "El discernimiento espiritual no es intuición",
    texto: "El discernimiento espiritual no es una intuición privada. Esta conversación lo vuelve a la Escritura, que prueba lo que se oye y sujeta el juicio al pasaje.",
    enlace: `${PAGINA}/el-discernimiento-espiritual-no-es-intuicion`,
    audio: `${AUDIO}/discernimiento.m4a`,
    bytes: 22902062,
    segundos: 1016,
    mime: "audio/x-m4a",
    publicado: "2026-11-25",
    hora: 10,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:planes-de-bien-o-la-carta-a-los-desterrados",
    titulo: "Planes de bien, o la carta a los desterrados",
    texto: "Jeremías 29:1–14. «Pensamientos de paz, y no de mal» vuelve a la carta que el profeta envió a los desterrados. La esperanza se oye en el exilio, no como una promesa de éxito inmediato.",
    enlace: `${PAGINA}/planes-de-bien-o-la-carta-a-los-desterrados`,
    audio: `${AUDIO}/planes-de-bien-jeremias-29.m4a`,
    bytes: 24113115,
    segundos: 1032,
    mime: "audio/x-m4a",
    publicado: "2026-11-18",
    hora: 11,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:todo-lo-puedo-o-el-que-me-fortalece",
    titulo: "Todo lo puedo, o el que me fortalece",
    texto: "Filipenses 4. «Todo lo puedo en Cristo que me fortalece» se oye en el contentamiento del apóstol, en la escasez y en la abundancia, y no como un lema prestado para el éxito.",
    enlace: `${PAGINA}/todo-lo-puedo-o-el-que-me-fortalece`,
    audio: `${AUDIO}/todo-lo-puedo-filipenses-4.m4a`,
    bytes: 18782466,
    segundos: 809,
    mime: "audio/x-m4a",
    publicado: "2026-11-18",
    hora: 10,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:kybalion-a-la-luz-de-la-biblia",
    titulo: "El Kybalión a la luz de la Biblia",
    texto: "Frases que circulan como si fueran Escritura —decretar para que se manifieste, ser uno con el universo— se rastrean hasta el hermetismo del Kybalión y se ponen al lado del Dios creador y de su gracia. El cimiento es la palabra de Dios, que permanece para siempre.",
    enlace: `${PAGINA}/kybalion-a-la-luz-de-la-biblia`,
    audio: `${AUDIO}/kybalion-a-la-luz-de-la-biblia-64k.m4a`,
    bytes: 29616458,
    segundos: 1291,
    mime: "audio/x-m4a",
    publicado: "2026-11-11",
    hora: 11,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:cuando-dios-parece-callar",
    titulo: "Cuando Dios parece callar",
    texto: "Cuando el creyente deja de oír, busca un diagnóstico simple. Esta conversación examina si lo que ensordece es una voluntad que se resiste o una herida que todavía no sana, y deja abierta la pregunta de cómo vuelve a oír quien se siente lejos.",
    enlace: `${PAGINA}/cuando-dios-parece-callar`,
    audio: `${AUDIO}/cuando-dios-parece-callar-64k.m4a`,
    bytes: 30143222,
    segundos: 1308,
    mime: "audio/x-m4a",
    publicado: "2026-11-11",
    hora: 10,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:episodio:optimizar-el-ego",
    titulo: "Optimizar el ego o nacer de nuevo",
    texto: "Pone frente a frente el intento de mejorar el propio yo y el llamado de la Escritura a nacer de nuevo. El arrepentimiento no es una técnica de dominio personal: es una vida nueva que el hombre no se fabrica.",
    enlace: `${PAGINA}/optimizar-el-ego`,
    audio: `${AUDIO}/optimizar-ego-64k.m4a`,
    bytes: 38162524,
    segundos: 1657,
    mime: "audio/x-m4a",
    publicado: "2026-11-10",
    hora: 10,
    tipo: "full",
  },
  {
    id: "tag:cieloefata.com,2026:curso:dia-1",
    titulo: "Muestra. La puerta del sabio · Esdras 7:10",
    texto: "Muestra del Curso Experto Bíblico, día 1. Esdras preparó su corazón para inquirir la ley de Jehová, para cumplirla y para enseñar en Israel sus estatutos y decretos. La lección trata de esa puerta: conocer a Dios, no acumular datos.",
    enlace: CURSO_DIA_1,
    audio:
      "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com/curso/dia-1.mp3",
    bytes: 25992092,
    segundos: 4332,
    mime: "audio/mpeg",
    publicado: "2026-11-04",
    hora: 10,
    tipo: "bonus",
  },
];

const DIAS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MESES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** RFC 2822 en America/Caracas (UTC−4, sin horario de verano). */
export function pubDateRfc2822(iso: string, hora: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d, hora + 4, 0, 0));
  const dd = String(utc.getUTCDate()).padStart(2, "0");
  const hh = String(hora).padStart(2, "0");
  return `${DIAS[utc.getUTCDay()]}, ${dd} ${MESES[utc.getUTCMonth()]} ${utc.getUTCFullYear()} ${hh}:00:00 -0400`;
}

export function duracionItunes(segundos: number): string {
  const s = Math.round(segundos);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return [h, m, r].map((n) => String(n).padStart(2, "0")).join(":");
}

export function duracionIso(segundos: number): string {
  const s = Math.round(segundos);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `PT${h ? `${h}H` : ""}${m}M${r}S`;
}

export function descripcionEpisodio(ep: EpisodioFeed): string {
  return `${ep.texto} ${CTA}`;
}

export function episodiosPorFecha(): EpisodioFeed[] {
  return [...EPISODIOS].sort((a, b) => {
    if (a.publicado !== b.publicado) return a.publicado < b.publicado ? 1 : -1;
    return b.hora - a.hora;
  });
}

export function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderPodcastRss(): string {
  const items = episodiosPorFecha()
    .map((ep) => {
      const descripcion = descripcionEpisodio(ep);
      const html = `<p>${xmlEscape(ep.texto)}</p><p><a href="${xmlEscape(CURSO_DIA_1)}">La primera lección del Curso Experto Bíblico</a></p>`;
      return [
        "    <item>",
        `      <title>${xmlEscape(ep.titulo)}</title>`,
        `      <description>${xmlEscape(descripcion)}</description>`,
        `      <content:encoded>${xmlEscape(html)}</content:encoded>`,
        `      <link>${xmlEscape(ep.enlace)}</link>`,
        `      <guid isPermaLink="false">${xmlEscape(ep.id)}</guid>`,
        `      <pubDate>${pubDateRfc2822(ep.publicado, ep.hora)}</pubDate>`,
        `      <enclosure url="${xmlEscape(ep.audio)}" length="${ep.bytes}" type="${ep.mime}" />`,
        `      <itunes:duration>${duracionItunes(ep.segundos)}</itunes:duration>`,
        `      <itunes:explicit>false</itunes:explicit>`,
        `      <itunes:episodeType>${ep.tipo}</itunes:episodeType>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">`,
    `  <channel>`,
    `    <title>${xmlEscape(FEED_TITLE)}</title>`,
    `    <description>${xmlEscape(CANAL_DESCRIPCION)}</description>`,
    `    <link>${SHOW_URL}</link>`,
    `    <language>es</language>`,
    `    <copyright>© 2026 Alejandro Sirit. Todos los derechos reservados.</copyright>`,
    `    <lastBuildDate>${FEED_LAST_BUILD}</lastBuildDate>`,
    `    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />`,
    `    <image>`,
    `      <url>${COVER_URL}</url>`,
    `      <title>${xmlEscape(FEED_TITLE)}</title>`,
    `      <link>${SHOW_URL}</link>`,
    `    </image>`,
    `    <itunes:image href="${COVER_URL}" />`,
    `    <itunes:author>Dr. Alejandro Sirit</itunes:author>`,
    `    <itunes:summary>${xmlEscape(CANAL_DESCRIPCION)}</itunes:summary>`,
    `    <itunes:explicit>false</itunes:explicit>`,
    `    <itunes:type>episodic</itunes:type>`,
    `    <itunes:owner>`,
    `      <itunes:name>Alejandro Sirit</itunes:name>`,
    `      <itunes:email>${xmlEscape(OWNER_EMAIL)}</itunes:email>`,
    `    </itunes:owner>`,
    `    <itunes:category text="Religion &amp; Spirituality">`,
    `      <itunes:category text="Christianity" />`,
    `    </itunes:category>`,
    items,
    `  </channel>`,
    `</rss>`,
    ``,
  ].join("\n");
}

export function podcastSeriesLd() {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: FEED_TITLE,
    description: CANAL_DESCRIPCION,
    url: SHOW_URL,
    webFeed: FEED_URL,
    image: COVER_URL,
    inLanguage: "es",
    author: {
      "@type": "Person",
      name: "Alejandro Sirit",
      url: "https://www.cieloefata.com/nosotros",
    },
    publisher: {
      "@type": "Organization",
      name: "Cielo Efata",
      url: "https://www.cieloefata.com/",
    },
    episode: episodiosPorFecha().map((ep) => ({
      "@type": "PodcastEpisode",
      name: ep.titulo,
      description: descripcionEpisodio(ep),
      url: ep.enlace,
      datePublished: `${ep.publicado}T${String(ep.hora).padStart(2, "0")}:00:00-04:00`,
      duration: duracionIso(ep.segundos),
      associatedMedia: {
        "@type": "MediaObject",
        contentUrl: ep.audio,
        contentSize: String(ep.bytes),
        encodingFormat: ep.mime === "audio/mpeg" ? "audio/mpeg" : "audio/mp4",
      },
    })),
  };
}
