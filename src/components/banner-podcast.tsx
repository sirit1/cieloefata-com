import { BtnArrow } from "@/components/motif";
import { conVueltaCielo } from "@/lib/volver-revelatio";

const INDICE = "https://revelatio.app/episodios";
/** La portada: el helper de vuelta conserva la ruta, no el ancla. */
const VUELTA = "/";
/** Programa de RevelatiO en Spotify, el mismo que abre https://revelatio.app/episodios. */
const SPOTIFY_SHOW = "https://open.spotify.com/show/2cIrJz5APEEmPyT5IuupV7";

type Episodio = {
  n: number;
  titulo: string;
  url: string;
  duracion: string;
  publicado: string;
  arte: string;
  spotify: string;
  sinopsis?: string;
};

/** Catálogo de RevelatiO en la portada, comprobado el 1 de enero de 2027. Treinta y un episodios. */
const EPISODIOS: readonly Episodio[] = [
  {
    n: 31,
    titulo: "La trampa de decretar en Año Nuevo",
    url: "https://revelatio.app/episodios/la-trampa-de-decretar-en-ano-nuevo",
    duracion: "22:44",
    publicado: "1 de enero de 2027",
    arte: "https://revelatio.app/img/episodios/la-trampa-de-decretar-en-ano-nuevo.jpg",
    spotify: "https://open.spotify.com/episode/389THeogt79vwWooKEQXOW",
    sinopsis:
      "Dos voces debaten los decretos y rituales cristianos de fin de año frente a la fidelidad bíblica: a partir de Mateo 7:7, explican que pedir a Dios exige someterse a su voluntad, reconocer el pecado, arrepentirse y perseverar.",
  },
  {
    n: 30,
    titulo: "Gracia barata o santidad innegociable",
    url: "https://revelatio.app/episodios/gracia-barata-o-santidad-innegociable",
    duracion: "17:55",
    publicado: "29 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/gracia-barata-o-santidad-innegociable.jpg",
    spotify: "https://open.spotify.com/episode/6X76f7QuHZT37I9y9aD5kZ",
    sinopsis:
      "Ante la desinformación y el relativismo moral, dos voces discuten si la gracia de Dios tolera la fragilidad humana o transforma al creyente para vivir en santidad, y cierran con siete pasos prácticos centrados en la Escritura, la oración, congregarse y mirar a Cristo.",
  },
  {
    n: 29,
    titulo: "El dilema de la restitución: el gran cierre de Job",
    url: "https://revelatio.app/episodios/job-dilema-de-la-restitucion",
    duracion: "24:42",
    publicado: "24 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/job-dilema-de-la-restitucion.jpg",
    spotify: "https://open.spotify.com/episode/0WsMMUSQdGqRGU7bJOJ7Cb",
    sinopsis:
      "El cierre pregunta qué significa la restitución de Job. La conversación rechaza que Dios le esté pagando una deuda, y presenta el doble como gracia y como la presencia de Dios, que es más que una explicación.",
  },
  {
    n: 28,
    titulo: "Behemot y Leviatán: el debate ante el torbellino",
    url: "https://revelatio.app/episodios/job-behemot-y-leviatan",
    duracion: "21:56",
    publicado: "24 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/job-behemot-y-leviatan.jpg",
    spotify: "https://open.spotify.com/episode/3hy6p5fFcPoNCvI6kvY3K2",
    sinopsis:
      "Desde la imagen de una barca dentro de un huracán, la conversación llega a los capítulos 40 y 41, donde Dios responde desde el torbellino y habla de Behemot y Leviatán. El debate deja el misterio abierto y afirma que el sufrimiento no escapa del gobierno de Dios.",
  },
  {
    n: 27,
    titulo: "El prólogo celestial de Job",
    url: "https://revelatio.app/episodios/job-prologo-celestial",
    duracion: "14:14",
    publicado: "24 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/job-prologo-celestial.jpg",
    spotify: "https://open.spotify.com/episode/54giR30hToDahcRvCRx17N",
    sinopsis:
      "El debate entra en los capítulos 1 y 2, el prólogo celestial. Una voz lee esa escena como demostración de la soberanía de Dios, que pone límites al mal. La otra la lee como la vindicación del carácter de Dios frente a la acusación de que nadie lo ama sin interés.",
  },
  {
    n: 26,
    titulo: "Yo sé que mi Redentor vive: Job y el cuidado del que sufre",
    url: "https://revelatio.app/episodios/job-yo-se-que-mi-redentor-vive",
    duracion: "19:47",
    publicado: "24 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/job-yo-se-que-mi-redentor-vive.jpg",
    spotify: "https://open.spotify.com/episode/5nAmzq7oBBYCwPoQNaPRlN",
    sinopsis:
      "La conversación pregunta cómo acompañar al que sufre. Una voz sostiene que el clamor de Job por un goel, un redentor, halla su respuesta en Cristo, el Siervo sufriente. La otra advierte que apresurar esa respuesta puede repetir el error de los amigos, y defiende los siete días de silencio (Job 2:13) y el derecho al lamento. Concluyen que la verdad de la cruz y la compasión que se sienta en el polvo deben ir juntas.",
  },
  {
    n: 25,
    titulo: "Cuando Dios no da explicaciones: el misterio de Job",
    url: "https://revelatio.app/episodios/job-cuando-dios-no-da-explicaciones",
    duracion: "20:14",
    publicado: "24 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/job-cuando-dios-no-da-explicaciones.jpg",
    spotify: "https://open.spotify.com/episode/7IbE3LmyjRuB39IBvvIvQJ",
    sinopsis:
      "El debate recorre los capítulos 3 al 42: la teología de la retribución de Elifaz, Bildad y Zofar, el lamento de Job y su clamor por un mediador, los discursos de Eliú y la respuesta de Dios desde el torbellino. Una voz lee el libro como un proceso pedagógico que culmina en la intercesión de Job por sus amigos; la otra, como el derrumbe de toda teología humana ante la majestad de Dios. Las dos rechazan la idea de un Dios «máquina expendedora».",
  },
  {
    n: 24,
    titulo: "¿Soberanía o crisol? El evangelio acomodado frente a Job",
    url: "https://revelatio.app/episodios/job-soberania-o-crisol",
    duracion: "17:22",
    publicado: "24 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/job-soberania-o-crisol.jpg",
    spotify: "https://open.spotify.com/episode/5TfUzC15Y3Ln0CN9dCufnr",
    sinopsis:
      "Dos voces debaten si el sufrimiento de Job es ante todo una demostración de la soberanía de Dios, que llama a adorar sin exigir explicaciones, o un crisol de disciplina paternal que refina la fe. En el camino aparecen el silencio de Dios, la Palabra atesorada más que el pan (Job 23:12) y la cruz. Ambas coinciden en rechazar la fe condicionada que solo ama a Dios mientras Él da.",
  },
  {
    n: 23,
    titulo: "Dios no es Dios de confusión",
    url: "https://revelatio.app/episodios/dios-no-es-dios-de-confusion",
    duracion: "20:13",
    publicado: "19 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/dios-no-es-dios-de-confusion.jpg",
    spotify: "https://open.spotify.com/episode/4t77GRrgivaAsHq99ETeri",
    sinopsis:
      "Abre con un auditorio lleno donde las luces bajan y decenas de personas caen, lloran o balbucean, mientras desde la plataforma se declara que es un mover de Dios. La conversación traza la línea entre la obra genuina del Espíritu y el espectáculo emocional o la manipulación humana, anclada en 1 Corintios 14:33: «Dios no es Dios de confusión, sino de paz». Recuerda que el fruto del Espíritu incluye el dominio propio (Gálatas 5:22-23), advierte del sincretismo y de quienes por avaricia hacen mercadería de los creyentes (2 Pedro 2), y señala que la prueba decisiva es hacia dónde apunta un ministerio: a Cristo o al líder. Ante el error, el creyente es atalaya, como un faro que señala las rocas: advierte con fidelidad, sin chismes ni contiendas, sin cargar con la respuesta del otro (Ezequiel 33:1-9).",
  },
  {
    n: 22,
    titulo: "¿Predicar el texto o cuidar el cristal?",
    url: "https://revelatio.app/episodios/predicar-el-texto-o-cuidar-el-cristal",
    duracion: "14:08",
    publicado: "11 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/predicar-el-texto-o-cuidar-el-cristal.jpg",
    spotify: "https://open.spotify.com/episode/2LkYBPJ0W9FflkzlbaKDte",
    sinopsis:
      "¿El púlpito entrega el texto o lo protege hasta dejarlo sin filo? La conversación examina la tentación de suavizar la Escritura para no herir, y defiende una predicación fiel aunque incomode. Antes de la despedida queda una palabra pastoral: sembrar el evangelio de Dios con el texto fiel y dejar en Él el crecimiento.",
  },
  {
    n: 21,
    titulo: "Traducciones new age que diluyen la teología",
    url: "https://revelatio.app/episodios/traducciones-new-age-que-diluyen-la-teologia",
    duracion: "11:15",
    publicado: "11 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/traducciones-new-age-que-diluyen-la-teologia.jpg",
    spotify: "https://open.spotify.com/episode/1EDdtbE7BDmzycsgkyBhli",
    sinopsis:
      "Hay traducciones que cambian el peso de las palabras y dejan la teología más blanda de lo que el texto dijo. La conversación pone ese suavizado delante del lector y lo distingue de una traducción fiel. Si te importa lo que dicen las palabras originales, este episodio te ayudará a mirar tu Biblia con más atención.",
  },
  {
    n: 20,
    titulo: "¿Confías en el texto que tienes?",
    url: "https://revelatio.app/episodios/confias-en-el-texto-que-tienes",
    duracion: "12:52",
    publicado: "11 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/confias-en-el-texto-que-tienes.jpg",
    spotify: "https://open.spotify.com/episode/2CgmS8lIOv9jL4KRIqpmTE",
    sinopsis:
      "¿Podemos fiarnos del texto bíblico que abrimos en casa? La conversación recorre el camino desde el texto masorético y los manuscritos griegos hasta la traducción moderna, y deja delante una pregunta seria: ¿ese texto es el que fue entregado, o uno ya acomodado?",
  },
  {
    n: 19,
    titulo: "¿Te quieren o solo te necesitan?",
    url: "https://revelatio.app/episodios/te-quieren-o-solo-te-necesitan",
    duracion: "19:03",
    publicado: "11 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/te-quieren-o-solo-te-necesitan.jpg",
    spotify: "https://open.spotify.com/episode/0P9SQRDoaEEPEg72BAuGNc",
    sinopsis:
      "Hay un amor que cobra cada favor y hay otro, el ágape, que busca el bien del otro sin esperar pago. La conversación aclara que amar así no obliga a soportar la manipulación, porque Proverbios 4:23 manda guardar el corazón. El modelo es Cristo, que murió por nosotros cuando aún éramos impíos.",
  },
  {
    n: 18,
    titulo: "Pánico profético versus escatología bíblica",
    url: "https://revelatio.app/episodios/panico-profetico-versus-escatologia-biblica",
    duracion: "10:40",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/panico-profetico-versus-escatologia-biblica.jpg",
    spotify: "https://open.spotify.com/episode/2nanSc45tBPb8j4cKX6x0H",
    sinopsis:
      "IA, ovnis, guerra e industria del miedo frente al cumplimiento en Cristo. Cierra con un llamado a apagar el espectáculo apocalíptico.",
  },
  {
    n: 17,
    titulo: "La exclusividad de Cristo como único mediador",
    url: "https://revelatio.app/episodios/la-exclusividad-de-cristo-como-unico-mediador",
    duracion: "14:21",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/la-exclusividad-de-cristo-como-unico-mediador.jpg",
    spotify: "https://open.spotify.com/episode/5k4uRQDa0sRAScfcZ2atPs",
    sinopsis:
      "La humanidad se agolpa al borde del abismo cortando lianas. Judas 1:3 y la mediación única de Cristo frente a sistemas iniciáticos.",
  },
  {
    n: 16,
    titulo: "Sola Scriptura frente al esoterismo moderno",
    url: "https://revelatio.app/episodios/sola-scriptura-frente-al-esoterismo-moderno",
    duracion: "12:52",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/sola-scriptura-frente-al-esoterismo-moderno.jpg",
    spotify: "https://open.spotify.com/episode/2jmV6aYBJdVUoLLhtDhDn2",
    sinopsis:
      "La ruina arqueológica del principio: turistas y saqueadores construyen altares propios con piedras robadas. La evidencia manuscrita invita a leer la Biblia en sus propios términos.",
  },
  {
    n: 15,
    titulo: "¿Autoayuda o saqueo de la Biblia?",
    url: "https://revelatio.app/episodios/autoayuda-o-saqueo-de-la-biblia",
    duracion: "20:06",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/autoayuda-o-saqueo-de-la-biblia.jpg",
    spotify: "https://open.spotify.com/episode/6eUm2DBTF6BG6lnE7yCfwV",
    sinopsis:
      "Influencers y manuales de aeropuerto citan versículos para validar atracción, tarot o neurociencia popular. El debate pregunta si eso es iluminación o botín de un saqueo.",
  },
  {
    n: 14,
    titulo: "Mapa teológico de las epístolas paulinas",
    url: "https://revelatio.app/episodios/mapa-teologico-de-las-epistolas-paulinas",
    duracion: "20:50",
    publicado: "7 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/mapa-teologico-de-las-epistolas-paulinas.jpg",
    spotify: "https://open.spotify.com/episode/492csI1w3Zu7GREUmuBCGE",
    sinopsis:
      "Como quien abre un pergamino antiguo lleno de rutas, la conversación recorre las cartas de Pablo en tres niveles: para quien nunca ha abierto una Biblia, para quien pastorea una comunidad y para quien busca profundidad teológica. Presenta a Pablo, de perseguidor a apóstol, y la gracia como centro de su mensaje (Efesios 2:8). Luego trata el liderazgo que sirve según las cartas pastorales, el amor que sostiene a la comunidad y el orden de la salvación, y cierra afirmando que la gracia es la brújula que da sentido a cada parte del mapa y apunta a la obra de Cristo.",
  },
  {
    n: 13,
    titulo: "Las setenta semanas de Daniel a debate",
    url: "https://revelatio.app/episodios/las-setenta-semanas-de-daniel-a-debate",
    duracion: "28:06",
    publicado: "5 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/las-setenta-semanas-de-daniel-a-debate.jpg",
    spotify: "https://open.spotify.com/episode/6F8xiabGrbB0qXFdfvc5mg",
    sinopsis:
      "Sobre Daniel 9, una postura dispensacionalista defiende que las setenta semanas son un calendario literal y que la semana setenta sigue siendo futura para Israel. La otra, de lectura pactual, ve en Daniel 9:24 un cumplimiento unificado en Cristo, que terminó con el pecado y trajo justicia perdurable, y lee la destrucción de Jerusalén en el año 70 como juicio ya cumplido. El debate pasa por Apocalipsis, las cuatro bestias y la naturaleza del Reino, y advierte contra la especulación basada en el miedo y contra señalar anticristos en cada época.",
  },
  {
    n: 12,
    titulo: "Por qué se excluyeron los libros apócrifos",
    url: "https://revelatio.app/episodios/por-que-se-excluyeron-los-libros-apocrifos",
    duracion: "22:18",
    publicado: "5 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/por-que-se-excluyeron-los-libros-apocrifos.jpg",
    spotify: "https://open.spotify.com/episode/5pb1j3MTSYuTyWRJtFbYTv",
    sinopsis:
      "A partir de textos como 1 Enoc, que muchos cristianos de los primeros siglos tenían en alta estima, el debate pregunta por qué esos libros no están en la Biblia de hoy. Una voz rechaza la idea popular de una censura de élites y apela al canon hebreo, a los criterios de canonicidad y al carácter pseudoepigráfico de 1 Enoc. La otra subraya que Judas cita a Enoc como profecía y que el proceso fue más complejo de lo que suele contarse. Reconocer esa complejidad, concluyen, no amenaza la fe y ayuda a evitar la idea de que la Biblia cayó del cielo ya encuadernada.",
  },
  {
    n: 11,
    titulo: "Daniel, Enoc y el Hijo del Hombre",
    url: "https://revelatio.app/episodios/daniel-enoc-y-el-hijo-del-hombre",
    duracion: "21:19",
    publicado: "5 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/daniel-enoc-y-el-hijo-del-hombre.jpg",
    spotify: "https://open.spotify.com/episode/1SdjYhnUHhNjqiIGHbl1ja",
    sinopsis:
      "La conversación pregunta si la apocalíptica de Daniel es distinta por su sobriedad y su confianza en la soberanía de Dios sobre la historia, o si es inseparable de escritos como 1 Enoc. Una voz presenta a Daniel como el plano original, que culmina en el Hijo del hombre de Daniel 7, el título que Jesús se aplicó a sí mismo, y ve en los textos posteriores añadidos especulativos. La otra sostiene que hay continuidad y que esa literatura del periodo entre los testamentos fue decisiva para la esperanza mesiánica que heredó la primera iglesia.",
  },
  {
    n: 10,
    titulo: "Las fronteras del canon",
    url: "https://revelatio.app/episodios/las-fronteras-del-canon",
    duracion: "22:44",
    publicado: "5 de diciembre de 2026",
    arte: "https://revelatio.app/img/episodios/las-fronteras-del-canon.jpg",
    spotify: "https://open.spotify.com/episode/2wyRxXiL99c1EaI58eqb3e",
    sinopsis:
      "El debate recorre cómo se formó la frontera de los 66 libros: el canon hebreo que conocieron Jesús y los apóstoles, la cita de Enoc en la carta de Judas y los criterios con que la iglesia reconoció los escritos apostólicos. Una voz destaca la complejidad y las disputas del proceso, que llegaron hasta las dudas de Lutero; la otra ve en esas pruebas la providencia de Dios y la autoridad propia de los libros que resistieron. Ambas coinciden en que explorar esos bordes no debilita la Escritura, sino que muestra cómo la iglesia discernió la voz de su Creador, y en que sola Scriptura sigue siendo la regla de la fe.",
  },
  {
    n: 9,
    titulo: "Dios no es una máquina expendedora",
    url: "https://revelatio.app/episodios/dios-no-es-una-maquina-expendedora",
    duracion: "21:03",
    publicado: "26 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/dios-no-es-una-maquina-expendedora.jpg",
    spotify: "https://open.spotify.com/episode/4ZYPq3e07qV6Xb4FY18ntP",
  },
  {
    n: 8,
    titulo: "El amor cristiano exige aborrecer el mal",
    url: "https://revelatio.app/episodios/el-amor-cristiano-exige-aborrecer-el-mal",
    duracion: "16:47",
    publicado: "25 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/amor.jpg",
    spotify: "https://open.spotify.com/episode/7iCBf36gXP777J5nw1CMo9",
  },
  {
    n: 7,
    titulo: "La kénosis desde las cadenas de Pablo",
    url: "https://revelatio.app/episodios/la-kenosis-desde-las-cadenas-de-pablo",
    duracion: "19:12",
    publicado: "25 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/kenosis.jpg",
    spotify: "https://open.spotify.com/episode/13qMxb8CjxLQQpd6H5opZl",
  },
  {
    n: 6,
    titulo: "El discernimiento espiritual no es intuición",
    url: "https://revelatio.app/episodios/el-discernimiento-espiritual-no-es-intuicion",
    duracion: "16:55",
    publicado: "25 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/discernimiento.jpg",
    spotify: "https://open.spotify.com/episode/3217yOBsSCaVM2QqyMy9G8",
  },
  {
    n: 5,
    titulo: "Planes de bien, o la carta a los desterrados",
    url: "https://revelatio.app/episodios/planes-de-bien-o-la-carta-a-los-desterrados",
    duracion: "17:11",
    publicado: "18 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/planes-de-bien.jpg",
    spotify: "https://open.spotify.com/episode/7cZPIMww4ts7t74vhoQwTC",
    sinopsis:
      "El audio empieza con esa cita enviada en una tarjeta a quien pierde el trabajo o tiene que irse, y la devuelve a la carta a los desterrados.",
  },
  {
    n: 4,
    titulo: "Todo lo puedo, o el que me fortalece",
    url: "https://revelatio.app/episodios/todo-lo-puedo-o-el-que-me-fortalece",
    duracion: "13:28",
    publicado: "18 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/todo-lo-puedo.jpg",
    spotify: "https://open.spotify.com/episode/0dmPRcsAhCVyG4bm76TdWG",
    sinopsis:
      "El audio empieza con esa frase, dicha antes de un examen o de firmar un contrato, y la sitúa en Filipenses 4: contentamiento en la escasez y en la abundancia.",
  },
  {
    n: 3,
    titulo: "El Kybalión a la luz de la Biblia",
    url: "https://revelatio.app/episodios/kybalion-a-la-luz-de-la-biblia",
    duracion: "21:30",
    publicado: "11 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/kybalion-a-la-luz-de-la-biblia.jpg",
    spotify: "https://open.spotify.com/episode/32eIFNxrO7NBNXSMUGbnoD",
    sinopsis:
      "«Lo que decretas se manifiesta», «somos uno con el universo», «la energía que vibras»: son frases que se repiten en las iglesias como si fueran Escritura. El debate las rastrea hasta el hermetismo del Kybalión y las pone al lado del Dios creador y de su gracia. La pregunta que queda es sobre qué cimiento edificamos: una alquimia mental que hay que dominar a solas, o la palabra de Dios, que permanece para siempre.",
  },
  {
    n: 2,
    titulo: "Cuando Dios parece callar",
    url: "https://revelatio.app/episodios/cuando-dios-parece-callar",
    duracion: "21:47",
    publicado: "11 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/cuando-dios-parece-callar.jpg",
    spotify: "https://open.spotify.com/episode/1qknX4IzsKvLPE8teHMiAX",
    sinopsis:
      "Cuando dejamos de oír a Dios, queremos un diagnóstico tan claro como una radiografía, y el alma no funciona así. A partir de los diez obstáculos que describe Charles Stanley, el debate examina con honestidad si lo que nos ensordece es una voluntad que se resiste o una herida que todavía no sana. No se queda en la culpa ni en la terapia: deja abierta la pregunta de cómo vuelve a oír quien se siente lejos.",
  },
  {
    n: 1,
    titulo: "Optimizar el ego o nacer de nuevo",
    url: "https://revelatio.app/episodios/optimizar-el-ego",
    duracion: "27:37",
    publicado: "10 de noviembre de 2026",
    arte: "https://revelatio.app/img/episodios/optimizar-el-ego.jpg",
    spotify: "https://open.spotify.com/episode/2wWLVkd49RP2X6lyeFpJwR",
    sinopsis:
      "Llevamos siglos leyendo manuales para dominar a otros, y hoy leemos otros tantos para dominarnos a nosotros mismos: hábitos, rutinas y técnicas para gestionar el dolor. El debate pone a James Clear, Carnegie y Greene frente a la Escritura y pregunta si todo eso no sirve, al final, para anestesiar una bancarrota que no queremos mirar. La respuesta bíblica no es un yo mejorado, sino un arrepentimiento que humilla y una vida nueva que no fabricamos nosotros.",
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
          <div className="flex flex-wrap gap-3">
            <a
              href={conVueltaCielo(INDICE, VUELTA)}
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              Oír los episodios
              <BtnArrow />
            </a>
            <a
              href={SPOTIFY_SHOW}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Escúchalo en Spotify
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
                  <p className="mt-4">
                    <a
                      href={ep.spotify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      Escúchalo en Spotify
                    </a>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
