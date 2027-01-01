/**
 * Artículos de la casa. Cada uno nace del material que el sitio ya tiene sobre su pasaje
 * (aquí, el estudio de Santiago 1 y el tratado El crisol de lo oído).
 * Las citas, entre asteriscos, siguen la Reina-Valera 1960.
 * Texto bíblico tomado de la versión Reina-Valera © 1960 Sociedades Bíblicas en América Latina; © renovado 1988 Sociedades Bíblicas Unidas. Reina-Valera 1960® es una marca registrada de Sociedades Bíblicas Unidas, y se puede usar solamente bajo licencia.
 */
export const DESCRIPCION_ARTICULOS =
  "Artículos de Alejandro Sirit sobre un pasaje entero de la Escritura, escritos desde los estudios, tratados y obras de la casa, con la Reina-Valera 1960.";

export type Articulo = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  pasaje: string;
  published: string;
  resumen: string;
  secciones: readonly { titulo?: string; parrafos: readonly string[] }[];
  relacionados: readonly { to: string; label: string }[];
  /** Preguntas visibles al final del artículo. Si faltan, la página no emite FAQPage. */
  faq?: readonly { q: string; a: string }[];
};

export const articulos: readonly Articulo[] = [
  {
    slug: "santiago-3-de-una-misma-boca",
    title: "De una misma boca proceden bendición y maldición",
    seoTitle: "Santiago 3:9–12: de una misma boca | Alejandro Sirit",
    seoDescription:
      "Qué enseña Santiago 3:9–12: de una misma boca proceden bendición y maldición. La fuente, la higuera y el corazón nuevo que solo Dios da.",
    pasaje: "Santiago 3:9–12",
    published: "2026-10-13",
    resumen:
      "La boca que confiesa a Jesús como Señor no puede maldecir al hombre hecho a la semejanza de Dios: Santiago no pide una lengua mejor educada, sino una fuente nueva.",
    secciones: [
      {
        parrafos: [
          "Hay un hombre que esta mañana confesó con su boca que Jesús es el Señor, y la confesión fue verdadera, porque la Escritura la pone a la puerta de la salvación: *Que si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo* (Romanos 10:9). Pero el día avanza, y antes de la noche esa misma boca habrá dicho otras cosas. Santiago no escribe para los que nunca confesaron, sino para los hermanos que sí lo hicieron, y por eso su sentencia cae dentro de la iglesia y no fuera de ella: *Con ella bendecimos al Dios y Padre, y con ella maldecimos a los hombres, que están hechos a la semejanza de Dios. De una misma boca proceden bendición y maldición. Hermanos míos, esto no debe ser así* (Santiago 3:9–10).",
        ],
      },
      {
        titulo: "La misma lengua, el mismo día",
        parrafos: [
          "El apóstol no habla de dos clases de personas, unas que bendicen y otras que maldicen, sino de una sola boca que hace las dos cosas. El escándalo no está en que el impío maldiga, cosa que nadie espera de otro modo, sino en que el adorador vuelva del culto con la alabanza todavía en los labios y la descargue, convertida en desprecio, sobre el hermano que tiene delante. Santiago incluso se cuenta a sí mismo en el plural: bendecimos, maldecimos. Ya lo había confesado al principio del capítulo, cuando escribió *Porque todos ofendemos muchas veces* (Santiago 3:2), y quien lee este párrafo como si hablara del vecino ha dejado de leerlo en el primer pronombre.",
          "Lo que agrava la contradicción es el destinatario de la maldición. No se maldice a una cosa, sino a hombres *hechos a la semejanza de Dios*. El que bendice al Padre y maldice a su imagen pretende honrar el original mientras escupe sobre el retrato, y Dios no acepta esa división, porque toma como hecho a sí mismo lo que se hace contra el hombre que lleva su semejanza. Por eso la frase final no es una recomendación de buenos modales: *esto no debe ser así*. Es la constatación de que algo en el orden de la creación ha sido violado, y de que la alabanza de la mañana queda desmentida por la maldición de la tarde.",
        ],
      },
      {
        titulo: "La fuente no miente",
        parrafos: [
          "Santiago no se detiene en la exhortación; baja a la naturaleza de las cosas, porque quiere que el lector vea que el problema no está en la superficie de las palabras: *¿Acaso alguna fuente echa por una misma abertura agua dulce y amarga?* (Santiago 3:11). Nadie que haya sacado agua de un pozo necesita que le expliquen la pregunta. Una fuente da lo que tiene, y si por la misma abertura sale lo dulce y lo amargo, el agua dulce no prueba que la fuente esté sana; es lo amargo lo que revela el estado de la vena.",
          "El Señor había dicho lo mismo con palabras que no dejan escapatoria: *porque de la abundancia del corazón habla la boca. El hombre bueno del buen tesoro del corazón saca buenas cosas: y el hombre malo del mal tesoro saca malas cosas* (Mateo 12:34–35). La boca es la abertura, no el manantial. Quien intenta corregir la lengua sin tocar el corazón se parece al que pinta de azul el brocal de un pozo salobre: el agua seguirá amarga aunque el borde luzca limpio. Y el mismo pasaje del Evangelio añade la cuenta que todos daremos: *Porque por tus palabras serás justificado, y por tus palabras serás condenado* (Mateo 12:37).",
        ],
      },
      {
        titulo: "La higuera no da aceitunas",
        parrafos: [
          "La segunda imagen sale del huerto y no del pozo: *Hermanos míos, ¿puede acaso la higuera producir aceitunas, o la vid higos? Así también ninguna fuente puede dar agua salada y dulce* (Santiago 3:12). La fuente enseñaba que la boca revela lo que hay dentro; la higuera enseña que lo de dentro tiene una naturaleza fija, y que esa naturaleza no se cambia con esfuerzo. Ningún labrador consigue aceitunas de una higuera a fuerza de podarla, regarla o reprenderla. Si quiere aceitunas, necesita otro árbol.",
          "Aquí se cierra la puerta a toda solución de fachada. Pocos versículos antes el apóstol había escrito que *ningún hombre puede domar la lengua, que es un mal que no puede ser refrenado; llena de veneno mortal* (Santiago 3:8). Toda naturaleza de bestias y de aves se doma, pero la lengua no figura en el catálogo de lo domable. Esto no es una invitación al fatalismo, sino a la desesperación sana del que deja de confiar en sí mismo. El hombre no puede domar su lengua, pero Dios puede darle un corazón nuevo; el árbol no puede cambiar su fruto, pero el Señor puede injertarlo en otra raíz.",
        ],
      },
      {
        titulo: "Labios inmundos y un carbón del altar",
        parrafos: [
          "La Escritura conoce a un hombre que descubrió su boca delante del Rey. Isaías vio la gloria de Dios y no pudo decir otra cosa que esta: *¡Ay de mí! que soy muerto; porque siendo hombre inmundo de labios, y habitando en medio de pueblo que tiene labios inmundos, han visto mis ojos al Rey, Jehová de los ejércitos* (Isaías 6:5). El profeta no se acusó de pensamientos vagos, sino de labios. Y la respuesta del cielo no fue un curso de oratoria, sino fuego tomado del altar: *Y tocando con él sobre mi boca, dijo: He aquí que esto tocó tus labios, y es quitada tu culpa, y limpio tu pecado* (Isaías 6:7). La limpieza vino del lugar del sacrificio, y por eso apunta a la cruz, donde el Hijo derramó la sangre que limpia lo que ninguna disciplina humana alcanza.",
          "La convicción, entonces, no es un mal momento que haya que superar, sino el principio de la misericordia. El que ha oído Santiago 3 y ha reconocido su propia boca en el plural del apóstol no necesita justificarse diciendo que fue provocado, ni minimizar su maldición llamándola franqueza. Necesita confesarla con la misma boca que pecó: *Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad* (1 Juan 1:9).",
        ],
      },
      {
        titulo: "Volverse, y permanecer",
        parrafos: [
          "La confesión que no se vuelve arrepentimiento es otra palabra más de la misma fuente. Pedro llamó a sus oyentes a un cambio real de dirección: *Así que, arrepentíos y convertíos, para que sean borrados vuestros pecados* (Hechos 3:19). Para el que todavía no ha obedecido el evangelio, ese volverse comienza donde comenzó en Jerusalén: *Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo* (Hechos 2:38). Para el que ya fue bautizado y ha vuelto a maldecir, el camino es buscar al hermano ofendido antes de volver a cantar, porque la bendición que se ofrece a Dios mientras se retiene la reconciliación con su imagen sigue siendo agua amarga en la misma abertura.",
          "Después viene la perseverancia, que es la obra más larga. La lengua no se rinde en una tarde, y el creyente que hoy calla una maldición mañana tendrá que callarla otra vez. Por eso la oración del salmista no es de un solo día: *Pon guarda a mi boca, oh Jehová; guarda la puerta de mis labios* (Salmos 141:3). Y por eso Santiago, al terminar el capítulo, no promete una lengua domada por técnica, sino una sabiduría que viene de arriba, *primeramente pura, después pacífica, amable, benigna, llena de misericordia y de buenos frutos* (Santiago 3:17). Esos frutos son los de otro árbol.",
          "El que confesó esta mañana que Jesús es el Señor no tiene que fabricarse una boca nueva; tiene que permanecer junto a la fuente que no se agota y dejar que ella cambie lo que mana de él. *Porque somos hechos participantes de Cristo, con tal que retengamos firme hasta el fin nuestra confianza del principio* (Hebreos 3:14). Si al leer este párrafo has visto en tu propia boca la contradicción que Santiago denuncia, no la cubras con una palabra amable: confiésala, vuélvete, busca hoy al hermano que maldijiste y pide al Señor que guarde la puerta de tus labios mañana también.",
        ],
      },
    ],
    relacionados: [
      { to: "/obras/de-una-misma-boca", label: "De una misma boca · el libro sobre Santiago 3" },
      { to: "/articulos/santiago-2-la-fe-que-obra", label: "Santiago 2:14–26: la fe que obra" },
      { to: "/estudios/santiago-1", label: "Pronto para oír · estudio de Santiago 1:19–27" },
      { to: "/obras/el-altar-del-espejo", label: "El altar del espejo · Santiago 1" },
      { to: "/camino", label: "El camino · conocer a Dios, arrepentimiento, bautismo y firmeza" },
    ],
  },
  {
    slug: "santiago-2-la-fe-que-obra",
    title: "Santiago 2:14–26: la fe que obra",
    seoTitle: "Santiago 2: la fe sin obras es muerta | Alejandro Sirit",
    seoDescription:
      "Qué significa que la fe sin obras es muerta en Santiago 2:14–26: no una feria de méritos contra Pablo, sino la fe viva que salva y se ve en el hermano.",
    pasaje: "Santiago 2:14–26",
    published: "2026-10-06",
    resumen:
      "Santiago no corrige a Pablo: desnuda la mercancía que circula con el nombre de fe y no es fe, la que dice «id en paz» y no da pan.",
    secciones: [
      {
        parrafos: [
          "Hay una mercancía que circula con el nombre de fe y no es fe. Se reconoce porque habla con soltura, recita lo que conviene y despide al necesitado con una bendición en los labios y las manos vacías. Santiago la pone delante de la iglesia sin adornos y le hace una pregunta que no admite evasivas: *Hermanos míos, ¿de qué aprovechará si alguno dice que tiene fe, y no tiene obras? ¿Podrá la fe salvarle?* (Santiago 2:14). El apóstol no pregunta si la fe salva, sino si salva esa fe, la que solo se dice; y la respuesta que el párrafo entero va a dar es tan sobria como terrible: la fe sin obras es muerta.",
        ],
      },
      {
        titulo: "El hermano desnudo a la puerta",
        parrafos: [
          "Santiago no argumenta en el aire. Pone un cuerpo en la puerta de la asamblea: *Y si un hermano o una hermana están desnudos, y tienen necesidad del mantenimiento de cada día, y alguno de vosotros les dice: Id en paz, calentaos y saciaos, pero no les dais las cosas que son necesarias para el cuerpo, ¿de qué aprovecha?* (Santiago 2:15–16). Las palabras son correctas y el hermano sigue desnudo. Por eso la conclusión cae con todo su peso: *Así también la fe, si no tiene obras, es muerta en sí misma* (Santiago 2:17).",
          "Santiago no dice que esa fe sea débil, ni incompleta, ni que le falte madurez para crecer con el tiempo; dice que está muerta. El hermano desnudo del capítulo segundo ya se anunciaba en el huérfano y la viuda del primero, donde la religión pura consistía en visitarlos en sus tribulaciones, y el que oyó la palabra y se fue sin hacer es el mismo que ahora despide al hambriento con un saludo.",
        ],
      },
      {
        titulo: "También los demonios creen",
        parrafos: [
          "El apóstol se adelanta a la objeción del que separa la fe de las obras como si fueran dos dones repartidos entre distintos creyentes: *Pero alguno dirá: Tú tienes fe, y yo tengo obras: muéstrame tu fe sin tus obras, y yo te mostraré mi fe por mis obras* (Santiago 2:18). La fe es invisible en su raíz, pero no lo es en su fruto, y el que pretende tenerla sin que nada la muestre pide que se le crea por su palabra, que es precisamente lo que está en cuestión.",
          "Luego viene la frase que debería hacer temblar a toda ortodoxia satisfecha de sí misma: *Tú crees que Dios es uno; bien haces: también los demonios creen, y tiemblan* (Santiago 2:19). Los demonios conocen la gramática del credo y tiemblan; acumular doctrina mientras se vive en amargura no es oír, sino la sordera ilustrada de quien sabe mucho y no se ha rendido. El asentimiento a una verdad correcta no es todavía la fe que salva, porque la fe que salva no se queda en la frase: se entrega a Dios, y el que se ha entregado ya no se pertenece.",
        ],
      },
      {
        titulo: "Abraham en el altar, Rahab en la ventana",
        parrafos: [
          "Santiago llama entonces a dos testigos tan distintos que nadie podría confundirlos. El primero es el padre de la fe: *¿No fue justificado por las obras Abraham nuestro padre, cuando ofreció a su hijo Isaac sobre el altar? ¿No ves que la fe actuó juntamente con sus obras, y que la fe se perfeccionó por las obras? Y se cumplió la Escritura que dice: Abraham creyó a Dios, y le fue contado por justicia, y fue llamado amigo de Dios* (Santiago 2:21–23). El orden importa. Abraham creyó y le fue contado por justicia en Génesis 15; el altar del monte llegó años después, en Génesis 22, y no compró una justicia que ya había sido imputada, sino que la mostró y la llevó a su cumplimiento. La fe actuó juntamente con sus obras; no fueron las obras las que fabricaron la fe.",
          "La segunda testigo es una mujer pagana y de mala fama: *Asimismo también Rahab la ramera, ¿no fue justificada por obras, cuando recibió a los mensajeros y los envió por otro camino?* (Santiago 2:25). Hebreos la cuenta entre los que vivieron por fe, y Santiago señala la prueba de esa fe: abrió la puerta a los espías y arriesgó la vida por el Dios de Israel. Entre el patriarca y la ramera no hay otra cosa en común que esta, que ambos creyeron a Dios y su fe se movió. Por eso el párrafo se cierra con una imagen que no necesita comentario: *Porque como el cuerpo sin espíritu está muerto, así también la fe sin obras está muerta* (Santiago 2:26).",
        ],
      },
      {
        titulo: "Santiago no cancela a Pablo",
        parrafos: [
          "Se ha querido enfrentar este capítulo con Romanos, como si la Escritura se contradijera. Pablo escribe: *Concluimos, pues, que el hombre es justificado por fe sin las obras de la ley* (Romanos 3:28), y Santiago parece responder: *Vosotros veis, pues, que el hombre es justificado por las obras, y no solamente por la fe* (Santiago 2:24). Pero los dos apóstoles no responden a la misma pregunta ni combaten al mismo adversario. Romanos justifica al impío por la fe, contra el que pretende presentarse ante Dios con sus méritos; Santiago denuncia al que llama fe a lo que no obra, contra el que pretende presentarse ante Dios con una frase. Aun Pablo, a quien algunos oponen a Santiago, escribe que *no son los oidores de la ley los justos ante Dios, sino los hacedores de la ley serán justificados* (Romanos 2:13).",
          "La analogía de la fe se mantiene así entera: la justificación es por la fe sola, y la fe que justifica nunca está sola. Es sola como instrumento y nunca sola como vida. Pablo mismo lo dice en una línea: *la fe que obra por el amor* (Gálatas 5:6). Por eso hay dos muertos que comparten la misma tumba, el que cita a Pablo para no obrar y el que cita a Santiago para merecer. El primero ha fabricado un evangelio sin espejo; el segundo, un espejo sin evangelio.",
        ],
      },
      {
        titulo: "De la fe muerta a la fe viva",
        parrafos: [
          "Este pasaje no se escribió para que el lector mida la fe del vecino, sino para que se mire en él. Y lo primero que muestra es que no se trata de mejorar una religión, sino de conocer a Dios: *Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado* (Juan 17:3). Quien descubre que su fe era solo una frase no necesita un programa de buenas obras, sino que el Espíritu le convenza, porque esa es su obra: *Y cuando él venga, convencerá al mundo de pecado, de justicia y de juicio* (Juan 16:8).",
          "A la convicción le sigue el arrepentimiento, que no es un sentimiento al final de la lectura, sino un volverse: *Así que, arrepentíos y convertíos, para que sean borrados vuestros pecados* (Hechos 3:19). Pedro unió en el primer sermón de la iglesia el arrepentimiento y el agua: *Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo* (Hechos 2:38). El bautismo no es una obra que compre nada, sino la obediencia primera de una fe que ya no quiere quedarse en palabras. Y la conversión es esto mismo hecho vida: el que antes despedía al hermano con un saludo ahora le abre la puerta, le viste y le da pan, no para ser salvo, sino porque lo ha sido.",
          "Queda la perseverancia, que es la fe viva caminando en el tiempo. *Mas el que persevere hasta el fin, éste será salvo* (Mateo 24:13). La fe que obra no es un arranque de fervor que se apaga con la semana; es la que permanece fundada y firme, obra tras obra, hasta el día en que el Señor la encuentre. Si al leer Santiago 2 has visto que tu fe era solo una frase, no te consueles con una frase nueva: acércate a Cristo, arrepiéntete, pide el agua del bautismo si aún no la has recibido, y busca hoy al hermano necesitado que conoces por su nombre.",
        ],
      },
    ],
    relacionados: [
      { to: "/estudios/santiago-1", label: "Pronto para oír · estudio de Santiago 1:19–27" },
      { to: "/tratados/el-crisol-de-lo-oido", label: "El crisol de lo oído · tratado sobre Santiago 1:22–25" },
      { to: "/obras/el-altar-del-espejo", label: "El altar del espejo · Santiago 1:22–25" },
      { to: "/camino", label: "El camino · conocer a Dios, arrepentimiento, bautismo y firmeza" },
    ],
  },
  {
    slug: "que-dice-la-biblia-sobre-decretar-y-declarar",
    title: "¿Qué dice la Biblia sobre decretar y declarar?",
    seoTitle: "¿Qué dice la Biblia sobre decretar y declarar? | Cielo Efata",
    seoDescription:
      "Qué dice la Biblia sobre decretar y declarar en Año Nuevo: Santiago 4:13–15, Mateo 6:9–10, Mateo 7:7–11 y 1 Juan 5:14. Pedir sometidos a la voluntad de Dios.",
    pasaje: "Santiago 4:13–15",
    published: "2027-01-02",
    resumen:
      "La Biblia no enseña a decretar el futuro con palabras: enseña a pedir como hijos, conforme a la voluntad de Dios y diciendo “Si el Señor quiere” (Santiago 4:13–15).",
    secciones: [
      {
        parrafos: [
          "Cada comienzo de año muchas iglesias invitan a «decretar» y «declarar»: pronunciar en voz alta prosperidad, salud, puertas abiertas o victoria, con la confianza de que la palabra dicha tiene poder para hacer que suceda. La pregunta honesta no es si quien lo hace ama a Dios —muchos lo hacen con sinceridad—, sino qué dice la Escritura cuando se la lee en su contexto. Este artículo la recorre con el método de la casa: ver lo que está escrito, mirar el entorno, escuchar la lengua original, comparar con la doctrina del resto de la Biblia y terminar en una decisión.",
        ],
      },
      {
        titulo: "Respuesta breve",
        parrafos: [
          "La Biblia no enseña que el creyente pueda crear realidades pronunciando palabras. Ese poder pertenece solo a Dios: *Porque él dijo, y fue hecho; Él mandó, y existió* (Salmo 33:9). Al creyente se le enseña a pedir (*Pedid, y se os dará*, Mateo 7:7), a pedir conforme a la voluntad de Dios (*si pedimos alguna cosa conforme a su voluntad, él nos oye*, 1 Juan 5:14) y a someter sus planes a esa voluntad: *Si el Señor quiere, viviremos y haremos esto o aquello* (Santiago 4:15). La oración cristiana no decreta el futuro; lo pone en las manos del Padre, en el nombre de Jesucristo.",
        ],
      },
      {
        titulo: "1. Ver: lo que Santiago dice a los que planean el año",
        parrafos: [
          "Santiago escribe a creyentes que organizan su futuro con seguridad:",
          "*¡Vamos ahora! los que decís: Hoy y mañana iremos a tal ciudad, y estaremos allá un año, y traficaremos, y ganaremos; cuando no sabéis lo que será mañana. Porque ¿qué es vuestra vida? Ciertamente es neblina que se aparece por un poco de tiempo, y luego se desvanece. En lugar de lo cual deberíais decir: Si el Señor quiere, viviremos y haremos esto o aquello* (Santiago 4:13–15).",
          "El texto no condena hacer planes. Condena hacerlos como si el mañana nos perteneciera. La corrección de Santiago no es «decid con más fuerza lo que queréis que pase», sino lo contrario: reconoced que no sabéis lo que será mañana y poned cada plan bajo el *Si el Señor quiere*. Un decreto que afirma por adelantado lo que ocurrirá en el año se parece más a los mercaderes de Santiago 4:13 que a la humildad de Santiago 4:15.",
          "Y Santiago cierra con una advertencia seria: *Pero ahora os jactáis en vuestras soberbias. Toda jactancia semejante es mala* (Santiago 4:16). Hablar del futuro como si estuviera en nuestras manos es, para el apóstol, una forma de soberbia.",
        ],
      },
      {
        titulo: "2. Entorno: quién habla y a quién",
        parrafos: [
          "Santiago 4 viene después de un capítulo sobre la lengua (Santiago 3) y antes de una reprensión a los ricos que acumulan (Santiago 5:1–6). El hilo es el mismo: la autosuficiencia que olvida a Dios.",
          "Mateo 6 está en el Sermón del Monte. Jesús enseña a orar y contrasta la oración de los gentiles con la de los hijos: *Y orando, no uséis vanas repeticiones, como los gentiles, que piensan que por su palabrería serán oídos* (Mateo 6:7). La oración modelo no ordena nada a Dios; pide: *Venga tu reino. Hágase tu voluntad, como en el cielo, así también en la tierra* (Mateo 6:10).",
          "Mateo 7:7–11 está en el mismo sermón. Jesús invita a pedir con confianza, y describe a Dios como un Padre que da buenas cosas: *Pues si vosotros, siendo malos, sabéis dar buenas dádivas a vuestros hijos, ¿cuánto más vuestro Padre que está en los cielos dará buenas cosas a los que le pidan?* (Mateo 7:11). Un hijo pide a su padre; no le dicta.",
          "Marcos 11:23–24, muy citado para sostener los decretos, ocurre camino a Jerusalén, junto a la higuera seca y al templo que Jesús juzga. Y el versículo siguiente pone la condición que casi nunca se cita: *Y cuando estéis orando, perdonad, si tenéis algo contra alguno* (Marcos 11:25). Jesús habla de fe y de perdón en la oración, no de una técnica para conseguir lo que deseamos. La casa ya trató este pasaje en el tratado *A este monte*.",
        ],
      },
      {
        titulo: "3. Revelación: las palabras originales",
        parrafos: [
          "αἰτέω (aitéō, Strong G154), «pedir». Es el verbo de *Pedid, y se os dará* (Mateo 7:7). Significa pedir, solicitar. Quien pide reconoce que el otro tiene lo que él no tiene.",
          "προσεύχομαι (proseúchomai, Strong G4336), «orar». Es el verbo de Marcos 11:24: *todo lo que pidiereis orando*. La promesa está dentro de la oración, no fuera de ella.",
          "θέλημα (thélēma, Strong G2307), «voluntad». Aparece en *Hágase tu voluntad* (Mateo 6:10) y en *conforme a su voluntad* (1 Juan 5:14). La oración cristiana se mide por la voluntad de Dios, no por la intensidad de nuestras palabras.",
          "πιστεύω (pisteúō, Strong G4100), «creer». En Marcos 11:23–24 la fe se dirige a Dios (*Tened fe en Dios*, Marcos 11:22), no al poder de la frase pronunciada.",
          "דָּבָר (dâbâr, Strong H1697), «palabra». En la Escritura, la palabra que crea es la de Dios: *Así será mi palabra que sale de mi boca; no volverá a mí vacía, sino que hará lo que yo quiero* (Isaías 55:11). El texto dice «mi palabra», la de Jehová, y «lo que yo quiero», no lo que el hombre decreta.",
        ],
      },
      {
        titulo: "4. Doctrina: ¿quién tiene autoridad para decretar?",
        parrafos: [
          "La Escritura usa el lenguaje del decreto para Dios:",
          "*Y dijo Dios: Sea la luz; y fue la luz* (Génesis 1:3).",
          "*Porque él dijo, y fue hecho; Él mandó, y existió* (Salmo 33:9).",
          "*Dios no es hombre, para que mienta, Ni hijo de hombre para que se arrepienta. Él dijo, ¿y no hará? Habló, ¿y no lo ejecutará?* (Números 23:19).",
          "Cuando un hombre ocupa ese lugar, la Escritura lo llama pecado. La serpiente prometió: *seréis como Dios* (Génesis 3:5). El rey de Babilonia dijo en su corazón: *seré semejante al Altísimo* (Isaías 14:14). El problema de fondo de muchos decretos no es el volumen de la voz, sino el lugar desde el que se habla.",
          "A veces se cita *Determinarás asimismo una cosa, y te será firme* (Job 22:28). Pero quien habla allí es Elifaz, uno de los amigos de Job, y al final del libro Dios mismo dice: *no habéis hablado de mí lo recto, como mi siervo Job* (Job 42:7). No es una promesa de Dios para apoyar decretos.",
          "También se cita *La muerte y la vida están en poder de la lengua* (Proverbios 18:21). El proverbio enseña que nuestras palabras tienen peso moral y consecuencias, no que podamos crear realidades con ellas. La casa lo explica en *¿Qué significa Proverbios 18:21?* y en el tratado *La muerte y la vida*.",
        ],
      },
      {
        titulo: "5. Argumento: pedir no es decretar",
        parrafos: [
          "El Nuevo Testamento anima a pedir con fe y con perseverancia. Pero siempre pone el límite de la voluntad de Dios:",
          "*Y esta es la confianza que tenemos en él, que si pedimos alguna cosa conforme a su voluntad, él nos oye. Y si sabemos que él nos oye en cualquiera cosa que pidamos, sabemos que tenemos las peticiones que le hayamos hecho* (1 Juan 5:14–15).",
          "*Y todo lo que pidiereis al Padre en mi nombre, lo haré, para que el Padre sea glorificado en el Hijo* (Juan 14:13).",
          "Pedir «en mi nombre» no es una fórmula mágica: es pedir como quien pertenece a Cristo y busca la gloria del Padre.",
        ],
      },
      {
        titulo: "6. Cristo en el texto",
        parrafos: [
          "El modelo perfecto de oración está en Getsemaní:",
          "*Padre mío, si es posible, pase de mí esta copa; pero no sea como yo quiero, sino como tú* (Mateo 26:39).",
          "Jesús, el Hijo eterno, pide con toda su alma y a la vez se somete: *no sea como yo quiero, sino como tú*. Si el Señor mismo oró así, el discípulo no puede pretender una autoridad sobre el futuro que su Maestro no ejerció. Y en la cruz, Cristo cargó con nuestro pecado para abrirnos el camino al Padre: *Así que, hermanos, teniendo libertad para entrar en el Lugar Santísimo por la sangre de Jesucristo* (Hebreos 10:19). La confianza del creyente para pedir no está en sus palabras, sino en la sangre de Cristo.",
        ],
      },
      {
        titulo: "7. Decisión: cómo empezar el año delante de Dios",
        parrafos: [
          "1. Haz planes, pero con Santiago 4:15 en los labios. Escribe tus propósitos del año y añade: «Si el Señor quiere».",
          "2. Pide, no decretes. Lleva a Dios tus necesidades con confianza de hijo (Mateo 7:7–11), en el nombre de Jesús (Juan 14:13).",
          "3. Somete la petición a su voluntad. Pregunta si lo que pides está conforme a la Escritura (1 Juan 5:14).",
          "4. Perdona. Antes de pedir, revisa si tienes algo contra alguien (Marcos 11:25).",
          "5. Acepta la respuesta de Dios, aunque sea distinta. Pablo pidió tres veces y recibió: *Bástate mi gracia; porque mi poder se perfecciona en la debilidad* (2 Corintios 12:9).",
        ],
      },
      {
        titulo: "Oración",
        parrafos: [
          "Padre nuestro que estás en los cielos, al comenzar este año reconozco que no sé lo que será mañana. Perdóname por haber querido ocupar tu lugar y hablar como si el futuro me perteneciera. En el nombre de Jesús te pido lo que necesito, y te pido sobre todo que se haga tu voluntad en mi vida, como en el cielo, así también en la tierra. Dame fe para pedir, humildad para recibir lo que tú des y paz para descansar en tus manos. Amén.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Es pecado decretar o declarar en Año Nuevo?",
        a: "La Biblia no usa la palabra «decretar» para la oración del creyente. Lo que sí enseña es a pedir sometidos a la voluntad de Dios (Santiago 4:15; 1 Juan 5:14). Cuando una declaración pretende asegurar el futuro por el poder de las palabras, se aparta de ese modelo.",
      },
      {
        q: "¿Qué diferencia hay entre pedir y decretar?",
        a: "Pedir reconoce que Dios es el Señor y que él decide (Mateo 7:7–11). Decretar habla como si la palabra humana tuviera poder creador, algo que la Escritura atribuye solo a Dios (Salmo 33:9; Isaías 55:11).",
      },
      {
        q: "¿Marcos 11:23–24 enseña a declarar lo que queremos?",
        a: "Marcos 11:23–24 habla de fe en Dios dentro de la oración, y el versículo siguiente añade el perdón (Marcos 11:25). No enseña una técnica para obtener lo que deseamos.",
      },
      {
        q: "¿Qué debo decir al comenzar el año?",
        a: "Lo que Santiago recomienda: *Si el Señor quiere, viviremos y haremos esto o aquello* (Santiago 4:15), y lo que Jesús enseñó: *Hágase tu voluntad, como en el cielo, así también en la tierra* (Mateo 6:10).",
      },
      {
        q: "¿Puedo confesar las promesas de Dios?",
        a: "Sí. Recordar, meditar y confiar en las promesas de Dios es bueno. Lo que cambia es la dirección: la promesa es palabra de Dios que recibimos por fe, no una orden que le damos.",
      },
    ],
    relacionados: [
      {
        to: "https://revelatio.app/episodios/la-trampa-de-decretar-en-ano-nuevo",
        label: "Episodio 31 de RevelatiO · La trampa de decretar en Año Nuevo",
      },
      { to: "/preguntas/marcos-11-23-24", label: "¿Qué significa Marcos 11:23–24?" },
      { to: "/tratados/a-este-monte", label: "A este monte · tratado sobre Marcos 11:23–24" },
      { to: "/preguntas/proverbios-18-21", label: "¿Qué significa Proverbios 18:21?" },
      { to: "/tratados/la-muerte-y-la-vida", label: "La muerte y la vida · tratado sobre Proverbios 18:21" },
      { to: "/obras/bastate-mi-gracia", label: "Bástate mi gracia · 2 Corintios 12" },
      { to: "/obras/norma-normans-non-normata", label: "Norma normans non normata · la Escritura como norma" },
      { to: "https://revelatio.app/leer?libro=santiago&cap=4", label: "Lee Santiago 4 completo en RevelatiO" },
    ],
  },
  {
    slug: "jeremias-29-11-significado-en-su-contexto",
    title: "Jeremías 29:11: su significado real en el contexto de la carta a los desterrados",
    seoTitle: "Jeremías 29:11: significado real y explicación en su contexto | Cielo Efata",
    seoDescription:
      "El significado real de Jeremías 29:11 en su contexto: la carta a los desterrados en Babilonia, los setenta años de Jeremías 29:10 y la esperanza en Cristo.",
    pasaje: "Jeremías 29:10–14",
    published: "2027-01-02",
    resumen:
      "Jeremías 29:11 es una frase de la carta a los desterrados en Babilonia: Dios promete paz y porvenir después de setenta años, y esa esperanza se cumple plenamente en Cristo.",
    secciones: [
      {
        parrafos: [
          "Pocos versículos se citan tanto como Jeremías 29:11. Aparece en tarjetas, en graduaciones y en los propósitos de Año Nuevo, casi siempre como una promesa personal de éxito cercano. Pero el versículo es una frase dentro de una carta, y una carta se entiende leyéndola entera. Este artículo la lee desde el principio, con el método V.E.R.D.A.D., para encontrar el significado real de Jeremías 29:11, que es más profundo y más consolador que el uso que suele dársele.",
          "*Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis* (Jeremías 29:11).",
        ],
      },
      {
        titulo: "Respuesta breve",
        parrafos: [
          "Jeremías 29:11 es parte de la carta que el profeta Jeremías envió a los judíos deportados a Babilonia. Dios les promete paz y un porvenir, pero después de setenta años: *Cuando en Babilonia se cumplan los setenta años, yo os visitaré* (Jeremías 29:10). El «vosotros» es plural: un pueblo entero bajo la disciplina de Dios, al que se le manda edificar casas, plantar huertos y orar por la ciudad enemiga mientras espera (Jeremías 29:5–7). El versículo sí habla hoy al creyente, porque *las cosas que se escribieron antes, para nuestra enseñanza se escribieron* (Romanos 15:4), pero enseña la fidelidad de Dios a su palabra a través de una espera larga, no un atajo para el éxito personal.",
        ],
      },
      {
        titulo: "1. Ver: el versículo y los que lo rodean",
        parrafos: [
          "*Porque así dijo Jehová: Cuando en Babilonia se cumplan los setenta años, yo os visitaré, y despertaré sobre vosotros mi buena palabra, para haceros volver a este lugar. Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis. Entonces me invocaréis, y vendréis y oraréis a mí, y yo os oiré; y me buscaréis y me hallaréis, porque me buscaréis de todo vuestro corazón. Y seré hallado por vosotros, dice Jehová, y haré volver vuestra cautividad, y os reuniré de todas las naciones y de todos los lugares adonde os arrojé, dice Jehová; y os haré volver al lugar de donde os hice llevar* (Jeremías 29:10–14).",
          "Observa tres cosas:",
          "1. Jeremías 29:11 empieza con «Porque». Es la razón de Jeremías 29:10. Dios explica por qué los setenta años no son abandono: sus pensamientos hacia ellos son de paz.",
          "2. Jeremías 29:12 empieza con «Entonces». La invocación y la respuesta vienen después del plazo, no antes.",
          "3. Todo está en plural. «Vosotros», «os visitaré», «os haré volver». El destinatario es el pueblo desterrado.",
          "Quien se queda con Jeremías 29:11 y deja Jeremías 29:10 ha leído una tarjeta, no la carta.",
        ],
      },
      {
        titulo: "2. Entorno: la carta a los desterrados",
        parrafos: [
          "El capítulo abre identificando a los destinatarios: *Estas son las palabras de la carta que el profeta Jeremías envió de Jerusalén a los ancianos que habían quedado de los que fueron transportados, y a los sacerdotes y profetas y a todo el pueblo que Nabucodonosor llevó cautivo de Jerusalén a Babilonia* (Jeremías 29:1).",
          "A ese pueblo Dios le da instrucciones sorprendentes:",
          "*Edificad casas, y habitadlas; y plantad huertos, y comed del fruto de ellos. Casaos, y engendrad hijos e hijas… y multiplicaos ahí, y no os disminuyáis. Y procurad la paz de la ciudad a la cual os hice transportar, y rogad por ella a Jehová; porque en su paz tendréis vosotros paz* (Jeremías 29:5–7).",
          "No les dice «pronto saldréis». Les dice: instaláos, formad familias, y buscad el bien de la ciudad que os deportó. Es una llamada a la fidelidad en medio de una espera larga.",
          "Y les advierte contra los que prometían un regreso rápido: *No os engañen vuestros profetas que están entre vosotros, ni vuestros adivinos; ni atendáis a los sueños que soñáis. Porque falsamente os profetizan ellos en mi nombre; no los envié, ha dicho Jehová* (Jeremías 29:8–9). En el capítulo anterior, el profeta Hananías había anunciado: *Dentro de dos años haré volver a este lugar todos los utensilios de la casa de Jehová* (Jeremías 28:3). Jeremías 29:10 responde con setenta años. El contexto de Jeremías 29:11 es precisamente la corrección de una esperanza falsa y apresurada.",
        ],
      },
      {
        titulo: "3. Revelación: cuatro palabras hebreas",
        parrafos: [
          "La página de Cielo Efata sobre este versículo enlaza las fichas Strong del texto hebreo. Estas son las palabras clave:",
          "מַחֲשָׁבָה (majashabá, Strong H4284), «pensamiento, designio, plan». Es la palabra de *los pensamientos que tengo acerca de vosotros*. No se trata de un deseo pasajero de Dios, sino de su designio. La misma palabra aparece en *Porque mis pensamientos no son vuestros pensamientos* (Isaías 55:8), que subraya la distancia entre el designio de Dios y el nuestro.",
          "שָׁלוֹם (shalom, Strong H7965), «paz». Es la paz de los pensamientos de Dios en Jeremías 29:11, y es la misma palabra de Jeremías 29:7: *procurad la paz de la ciudad*. Shalom no es solo ausencia de conflicto, sino plenitud, bienestar completo. La paz que Dios piensa para su pueblo incluye su restauración.",
          "אַחֲרִית (ajarit, Strong H319), «fin, final, porvenir». Es el fin de *para daros el fin que esperáis*. Habla del desenlace, de lo que viene al final, no de un resultado inmediato.",
          "תִּקְוָה (tiqvá, Strong H8615), «esperanza». Es *que esperáis*. La raíz evoca una cuerda: aquello a lo que uno se aferra mientras espera. La esperanza de Jeremías 29:11 es la cuerda que sostiene al pueblo durante los setenta años.",
          "Juntas, las cuatro palabras dicen: Dios tiene un designio de paz para su pueblo, y ese designio tiene un final lleno de esperanza, aunque el camino pase por una larga espera.",
        ],
      },
      {
        titulo: "4. Doctrina: ¿se cumplió la promesa?",
        parrafos: [
          "Sí. La Escritura registra el cumplimiento:",
          "*En el primer año de Ciro rey de Persia, para que se cumpliese la palabra de Jehová por boca de Jeremías, despertó Jehová el espíritu de Ciro rey de Persia* (Esdras 1:1).",
          "Daniel entendió lo mismo leyendo al profeta: *en el año primero de su reinado, yo Daniel miré atentamente en los libros el número de los años de que habló Jehová al profeta Jeremías, que habían de cumplirse las desolaciones de Jerusalén en setenta años* (Daniel 9:2).",
          "La promesa era para el pueblo, y Dios la cumplió. Por eso Jeremías 29:11 no es una promesa vacía cuando se lee en contexto: es una prueba de que Dios cumple lo que dice, incluso cuando tarda.",
        ],
      },
      {
        titulo: "5. Argumento: ¿qué nos dice hoy?",
        parrafos: [
          "Romanos 15:4 autoriza a aplicar a la iglesia lo escrito antes, pero aplicarlo bien significa respetar lo que el texto dice. Jeremías 29:11 nos enseña hoy:",
          "Dios no abandona a los suyos en la disciplina. El destierro era consecuencia del pecado del pueblo, y aun así Dios tenía pensamientos de paz.",
          "La espera no es olvido. Los setenta años fueron largos, pero estaban contados.",
          "La fidelidad se vive donde Dios nos puso. Edificar, plantar, formar familia y orar por la ciudad (Jeremías 29:5–7) es la tarea mientras llega el fin.",
          "Hay que desconfiar de las promesas apresuradas. Los falsos profetas ofrecían dos años; Dios dijo setenta.",
          "Lo que el versículo no dice es que Dios garantiza a cada persona el éxito de sus proyectos personales en poco tiempo.",
        ],
      },
      {
        titulo: "6. Cristo en el texto",
        parrafos: [
          "El regreso de Babilonia fue real, pero no fue el final. Los profetas anunciaron una restauración mayor. Jeremías mismo prometió: *He aquí que vienen días, dice Jehová, en los cuales haré nuevo pacto con la casa de Israel y con la casa de Judá* (Jeremías 31:31). Ese nuevo pacto llegó en Cristo: *Esta copa es el nuevo pacto en mi sangre, que por vosotros se derrama* (Lucas 22:20).",
          "Y la búsqueda de todo corazón de Jeremías 29:13 encuentra su respuesta en Jesús: *Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí* (Juan 14:6). El desterrado más profundo no es el que vive lejos de su tierra, sino el que vive lejos de Dios por su pecado; y Cristo es quien lo trae de vuelta: *Porque también Cristo padeció una sola vez por los pecados, el justo por los injustos, para llevarnos a Dios* (1 Pedro 3:18).",
          "La paz de Jeremías 29:11 tiene su cumplimiento pleno en él: *Porque él es nuestra paz* (Efesios 2:14). Y el fin que esperamos no es solo volver a una tierra, sino estar con él: *Y yo Juan vi la santa ciudad, la nueva Jerusalén, descender del cielo, de Dios* (Apocalipsis 21:2).",
        ],
      },
      {
        titulo: "7. Decisión: cómo vivir Jeremías 29:11 esta semana",
        parrafos: [
          "1. Lee Jeremías 29 completo, no solo Jeremías 29:11.",
          "2. Pregúntate dónde te ha puesto Dios ahora. ¿Estás edificando, plantando y sirviendo allí, o esperas que Dios cambie el lugar antes de obedecer?",
          "3. Ora por tu ciudad, aunque no te resulte cómoda (Jeremías 29:7).",
          "4. Busca a Dios de todo corazón (Jeremías 29:13), y hazlo por medio de Cristo.",
          "5. Descansa en que Dios cumple su palabra, aunque el plazo sea más largo de lo que quisieras.",
        ],
      },
      {
        titulo: "Oración",
        parrafos: [
          "Señor, tú conoces los pensamientos que tienes acerca de tu pueblo, pensamientos de paz y no de mal. Perdóname cuando he querido usar tu palabra para asegurar mis propios planes. Enséñame a esperar en ti, a ser fiel donde me has puesto y a buscarte de todo corazón. Gracias porque en Cristo me has traído de vuelta a ti y me has dado una esperanza que no se acaba. En su nombre, amén.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué significa realmente Jeremías 29:11?",
        a: "Es una promesa de Dios al pueblo de Judá desterrado en Babilonia: sus pensamientos hacia ellos son de paz, y les dará un porvenir y una esperanza, después de setenta años de destierro (Jeremías 29:10–11).",
      },
      {
        q: "¿Jeremías 29:11 es una promesa personal?",
        a: "Fue dada en plural al pueblo desterrado. Se aplica hoy al creyente como enseñanza (Romanos 15:4): Dios es fiel a su palabra y no abandona a los suyos en la espera. No garantiza el éxito personal inmediato.",
      },
      {
        q: "¿Por qué habla de setenta años?",
        a: "Porque los falsos profetas anunciaban un regreso en dos años (Jeremías 28:3). Dios corrigió esa esperanza falsa y fijó setenta años (Jeremías 29:10), que se cumplieron con el regreso en tiempos de Ciro (Esdras 1:1).",
      },
      {
        q: "¿Cómo se relaciona Jeremías 29:11 con Cristo?",
        a: "El regreso de Babilonia anticipa una restauración mayor: el nuevo pacto prometido en Jeremías 31:31 y cumplido en la sangre de Cristo (Lucas 22:20), que nos lleva de vuelta a Dios (1 Pedro 3:18).",
      },
      {
        q: "¿Qué significa «el fin que esperáis»?",
        a: "En hebreo, *ajarit* (Strong H319) es el final o desenlace, y *tiqvá* (Strong H8615) es la esperanza. Juntas hablan de un desenlace lleno de esperanza al final de la espera, no de un resultado inmediato.",
      },
    ],
    relacionados: [
      { to: "/versiculos/jeremias-29-11", label: "¿Qué significa Jeremías 29:11? Contexto, hebreo y uso correcto" },
      {
        to: "https://revelatio.app/episodios/planes-de-bien-o-la-carta-a-los-desterrados",
        label: "Episodio de RevelatiO · Planes de bien o la carta a los desterrados",
      },
      { to: "https://revelatio.app/leer?libro=jeremias&cap=29", label: "Lee Jeremías 29 completo en RevelatiO" },
      { to: "/tratados/para-bien", label: "Para bien · tratado sobre Romanos 8:28" },
      { to: "/obras/portico-a-la-escritura", label: "Pórtico a la Escritura" },
      { to: "/obras/norma-normans-non-normata", label: "Norma normans non normata · la Escritura como norma" },
      {
        to: "/articulos/que-dice-la-biblia-sobre-decretar-y-declarar",
        label: "¿Qué dice la Biblia sobre decretar y declarar?",
      },
    ],
  },
];

export function articuloBySlug(slug: string) {
  return articulos.find((a) => a.slug === slug);
}
