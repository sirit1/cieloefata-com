/**
 * Versículo y párrafo de entrada de los días 1 a 30.
 * Vive en el servidor. El índice público solo lleva el título y la cita.
 * Del día 2 en adelante no se entregan si no hay nombre y correo.
 */
export type AperturaDia = { versiculo: string; intro: string };

const APERTURA: Record<number, AperturaDia> = {
  1: {
    versiculo: "Porque Esdras había preparado su corazón para inquirir la ley de Jehová y para cumplirla, y para enseñar en Israel sus estatutos y decretos.",
    intro: "Bienvenido a la primera lección de esta escuela bíblica. A lo largo de trescientos sesenta días, repartidos en doce módulos, vamos a caminar juntos por la Palabra de Dios con un propósito que conviene decir en voz alta desde el principio: no venimos a acumular datos, sino a conocer a Dios. Un hombre puede aprender los nombres de las veintidós letras hebreas, recitar la lista de los reyes de Judá, distinguir un aoristo de un perfecto y explicar la ruta de los viajes de Pablo, y todavía no haber entendido lo que la Escritura llama sabiduría. Por eso la primera lección no trata de gramática ni de fechas. Trata de la puerta por donde se entra. Si la puerta está mal, todo el edificio queda torcido; si la puerta es la correcta, cada lección posterior encuentra su lugar.",
  },
  2: {
    versiculo: "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia, a fin de que el hombre de Dios sea perfecto, enteramente preparado para toda buena obra.",
    intro: "Ayer entramos por la puerta del sabio: el temor de Jehová, el corazón preparado de Esdras, el orden de inquirir, cumplir y enseñar, y Cristo, que nos ha sido hecho sabiduría de Dios. Hoy ponemos el primer fundamento doctrinal de todo el edificio, y es una afirmación que la Biblia hace de sí misma desde su primera página hasta la última: Dios ha hablado. Si Dios no hubiera hablado, toda búsqueda de lo divino sería un esfuerzo humano por adivinar lo que hay detrás del silencio. Pero el Dios de la Escritura no es mudo. Es el Dios que dijo que fuese la luz, y fue la luz. Es el Dios que llamó a Abraham, que habló a Moisés, que puso sus palabras en la boca de los profetas, y que en estos postreros días nos ha hablado por el Hijo.",
  },
  3: {
    versiculo: "Y les dijo: Estas son las palabras que os hablé, estando aún con vosotros: que era necesario que se cumpliese todo lo que está escrito de mí en la ley de Moisés, en los profetas y en los salmos.",
    intro: "Ayer aprendimos que Dios ha hablado, que toda la Escritura es soplada por Dios, y que esa Palabra, por ser de Él, es inerrante: verdadera en todo lo que afirma, sin mezcla de error. Hoy surge, de necesidad, la pregunta siguiente: ¿cuáles son esos escritos? Si toda la Escritura es inspirada, necesitamos saber qué libros forman parte de la Escritura y cuáles no. Esa pregunta tiene un nombre técnico: la pregunta por el canon.",
  },
  4: {
    versiculo: "Sécase la hierba, marchítase la flor; mas la palabra del Dios nuestro permanece para siempre.",
    intro: "En los tres primeros días hemos puesto los cimientos: la puerta del sabio, que es el temor de Jehová; la revelación, la inspiración y la inerrancia, que nos dicen que Dios ha hablado y que su Palabra es verdadera en todo lo que afirma; y el canon, que nos dice cuáles son los libros inspirados. Hoy respondemos a una pregunta que todo creyente pensante se ha hecho alguna vez: si los escritos originales de Moisés, de Isaías, de Pablo y de Juan se perdieron hace muchos siglos, ¿cómo podemos estar seguros de que lo que tenemos hoy en las manos es lo que ellos escribieron?",
  },
  5: {
    versiculo: "Oye, Israel: Jehová nuestro Dios, Jehová uno es. Y amarás a Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todas tus fuerzas.",
    intro: "En el día cuatro vimos cómo la Palabra llegó hasta nuestras manos: por copias, por el cuidado de los escribas y de los masoretas, por el texto recibido, por una versión fiel en nuestra lengua. Hoy damos un paso que no es un adorno de eruditos. Abrimos la lengua en la que Dios quiso dar primero la Ley, los Profetas y los Escritos. No lo hacemos para que salgas de esta lección recitando veintidós nombres de letras como quien recita una lista y se cree sabio. Lo hacemos para oír una frase que Israel debió llevar sobre el corazón, y que el mismo Señor Jesús llamó el primero y grande mandamiento. Esa frase, en la Reina-Valera de mil novecientos sesenta, dice así: Oye, Israel: Jehová nuestro Dios, Jehová uno es. Y amarás a Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todas tus fuerzas. Deuteronomio 6:4-5.",
  },
  6: {
    versiculo: "En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.",
    intro: "Ayer oímos el Shemá en la lengua que Dios eligió primero, y aprendimos que las letras sirven a una confesión: Jehová nuestro Dios, Jehová uno es. Hoy abrimos la lengua en la que se escribió el evangelio, las cartas y el Apocalipsis. Otra vez, no haremos un desfile. El griego del Nuevo Testamento no está aquí para que salgas recitando un alfabeto y te creas iniciado. Está para que oigas, con más atención, una frase que esta escuela te pedirá de memoria, y que sostiene, con tres cláusulas, el umbral del cuarto evangelio: En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios. Juan 1:1.",
  },
  7: {
    versiculo: "Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que usa bien la palabra de verdad.",
    intro: "En seis días hemos recibido la Palabra como Palabra de Dios, inerrante en todo lo que afirma, reconocida en su canon, preservada hasta nuestras manos, oída en las lenguas en que fue escrita. Hoy preguntamos cómo se usa esa Palabra, porque se puede tener el texto y torcerlo, y porque el diablo mismo, en el desierto, dijo «escrito está». El versículo que gobierna la lección no es un lema de academia: Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que usa bien la palabra de verdad. 2 Timoteo 2:15.",
  },
  8: {
    versiculo: "Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad.",
    intro: "En el día seis oímos las tres cláusulas del umbral: el Verbo era en el principio, era con Dios, era Dios. En el día siete aprendimos a usar bien la Palabra, a no recortar, a dejar que una Escritura ilumine a la otra. Hoy ponemos ese método sobre el prólogo entero, Juan 1:1-18, y nos detenemos donde el evangelio nos lleva: no nos deja en la eternidad del Verbo como en una altura que no baja. Nos lleva a esto: Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad. Juan 1:14.",
  },
  9: {
    versiculo: "Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar.",
    intro: "En los días anteriores aprendimos las lenguas al servicio de un texto, y el modo de usar bien la Palabra, y vimos al Verbo hecho carne. Hoy cambiamos de escala, pero no de centro. En lugar de un prólogo con lupa, miramos un libro entero, el primero, y no lo recorreremos como un inventario de capítulos, ni como un álbum de orígenes curiosos. Lo leeremos como el libro en el que Dios, desde el huerto, pone una enemistad y una promesa: Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar. Génesis 3:15.",
  },
  10: {
    versiculo: "Porque primeramente os he enseñado lo que asimismo recibí: Que Cristo murió por nuestros pecados, conforme a las Escrituras; y que fue sepultado, y que resucitó al tercer día, conforme a las Escrituras;",
    intro: "Cerramos estos diez días donde debe cerrarse toda escuela que haya hablado de la Palabra, del canon, de las lenguas, de Cristo y de Génesis: en la resurrección corporal de Jesucristo. El hilo de la simiente, la herida del calcañar y el golpe a la cabeza no se entienden del todo sin este capítulo. Pablo no nos deja con una idea de supervivencia, ni con un rumor piadoso. Nos deja con un evangelio recibido, proclamado y testificado, y con una consecuencia que no admite un encogerse de hombros: si Cristo no resucitó, vana es nuestra predicación, vana es nuestra fe, y aún estáis en vuestros pecados. El texto que memorizaremos es el centro de ese evangelio: Porque primeramente os he enseñado lo que asimismo recibí: Que Cristo murió por nuestros pecados, conforme a las Escrituras; y que fue sepultado, y que resucitó al tercer día, conforme a las Escrituras; 1 Corintios 15:3-4.",
  },
  11: {
    versiculo: "La ley de Jehová es perfecta, que convierte el alma; El testimonio de Jehová es fiel, que hace sabio al sencillo.",
    intro: "Comenzamos hoy la segunda serie de esta escuela. En los primeros diez días pusimos los cimientos: entramos por la puerta del sabio, que es el temor de Jehová; aprendimos que Dios ha hablado y que toda la Escritura es soplada por Dios; conocimos el canon y el camino que recorrió el texto hasta llegar a nuestras manos; abrimos las puertas del hebreo y del griego; aprendimos a interpretar con un método recto; leímos de cerca el prólogo de Juan, recorrimos Génesis desde lo alto y defendimos la resurrección con los testigos de primera de Corintios quince. Todo eso respondía a una pregunta: ¿ha hablado Dios, y dónde está su palabra? Hoy hacemos la pregunta siguiente, que es tan decisiva como la primera: si Dios ha hablado en la Escritura, ¿basta lo que ha dicho?",
  },
  12: {
    versiculo: "Lámpara es a mis pies tu palabra, Y lumbrera a mi camino.",
    intro: "Ayer aprendimos que la Escritura es suficiente: que Dios ha dicho en ella todo lo necesario para su gloria y para nuestra salvación, fe y vida, y que no se le debe añadir ni quitar nada. Caminamos con el rey Josías, que halló el libro de la ley en la casa de Jehová y, al oírlo, rasgó sus vestidos. Pero esa historia deja una pregunta abierta. Josías entendió lo que oyó. Safán lo leyó y el rey lo comprendió lo bastante como para humillarse, hacer pacto y reformar la nación. ¿Es eso lo normal? ¿Puede un creyente común, sin estudios especiales, abrir la Biblia y entender lo que Dios dice? ¿O la Biblia es un libro oscuro, reservado a una casta de especialistas que deben interpretarlo por nosotros?",
  },
  13: {
    versiculo: "Y comenzando desde Moisés, y siguiendo por todos los profetas, les declaraba en todas las Escrituras lo que de él decían.",
    intro: "En los dos días anteriores estudiamos dos propiedades de la palabra de Dios. Primero, su suficiencia: la Escritura basta, y no se le debe añadir ni quitar nada. Después, su claridad: la Escritura se puede entender, y lo necesario para la salvación está dicho de tal modo que los sencillos pueden comprenderlo con los medios ordinarios. Pero ayer reconocimos con el apóstol Pedro que hay en la Biblia algunas cosas difíciles de entender. Y dijimos que esas cosas difíciles se aclaran por medio de otro principio, el más importante de toda la interpretación bíblica. Hoy vamos a estudiarlo a fondo.",
  },
  14: {
    versiculo: "Nunca se apartará de tu boca este libro de la ley, sino que de día y de noche meditarás en él, para que guardes y hagas conforme a todo lo que en él está escrito; porque entonces harás prosperar tu camino, y todo te saldrá bien.",
    intro: "Durante tres días hemos estudiado tres verdades sobre la palabra de Dios. La Escritura es suficiente: basta para la fe y para la vida. La Escritura es clara: se puede entender. Y la Escritura se interpreta con la Escritura: cada parte ilumina a las demás. Pero estas tres verdades tienen una consecuencia práctica que no podemos esquivar. Si la Biblia es suficiente, hay que conocerla entera. Si es clara, hay que leerla nosotros mismos. Y si cada parte ilumina a las demás, no podemos conocer bien ninguna parte sin conocer el conjunto. Por eso esta lección es, quizá, la más práctica de todo el módulo. Hoy no vamos a estudiar una doctrina nueva, sino a establecer una disciplina que sostendrá todo lo demás: la lectura de toda la Biblia, de principio a fin, con un plan y con perseverancia.",
  },
  15: {
    versiculo: "Dios, habiendo hablado muchas veces y de muchas maneras en otro tiempo a los padres por los profetas, en estos postreros días nos ha hablado por el Hijo, a quien constituyó heredero de todo, y por quien asimismo hizo el universo;",
    intro: "Ayer establecimos la disciplina de leer toda la Biblia, de principio a fin. Pero quien emprende un viaje largo necesita un mapa. El que abre el Antiguo Testamento sin un mapa se pierde fácilmente: treinta y nueve libros en nuestras Biblias, escritos a lo largo de unos mil años, con historias, leyes, genealogías, poemas, proverbios y profecías, que no siempre están ordenados según el tiempo en que ocurrieron. Muchos lectores llegan a los profetas sin saber cuándo vivió Isaías, ni qué rey gobernaba cuando predicó Jeremías, ni por qué Daniel estaba en Babilonia. Y así, cada libro queda como una isla aislada, sin relación con el resto.",
  },
  16: {
    versiculo: "Pero cuando vino el cumplimiento del tiempo, Dios envió a su Hijo, nacido de mujer y nacido bajo la ley, para que redimiese a los que estaban bajo la ley, a fin de que recibiésemos la adopción de hijos.",
    intro: "Ayer subimos a la montaña para mirar el Antiguo Testamento desde lo alto. Recorrimos siete épocas, desde la creación hasta el retorno del exilio, y terminamos con cuatrocientos años de espera y con la última promesa de Malaquías: he aquí, yo os envío el profeta Elías. Hoy vamos a mirar el otro valle, el del Nuevo Testamento. Es más pequeño en extensión: veintisiete libros, escritos en unos cincuenta o sesenta años, por menos de diez autores. Pero en él se cumple todo lo que el Antiguo Testamento esperaba.",
  },
  17: {
    versiculo: "Respondiendo Jesús, le dijo: Marta, Marta, afanada y turbada estás con muchas cosas. Pero sólo una cosa es necesaria; y María ha escogido la buena parte, la cual no le será quitada.",
    intro: "Durante dieciséis días hemos estudiado mucho. Aprendimos qué es un experto bíblico, cómo se reveló y se inspiró la Escritura, cómo se formó el canon y cómo se transmitió el texto. Aprendimos las letras hebreas y griegas, las primeras reglas de la hermenéutica, la exégesis de Juan uno, el panorama del Génesis, la apologética de la resurrección, la suficiencia, la claridad y la interpretación de la Escritura por la Escritura, la lectura de toda la Biblia y el mapa de los dos testamentos. Es mucho conocimiento. Y precisamente por eso, hoy tenemos que detenernos.",
  },
  18: {
    versiculo: "Mas alábese en esto el que se hubiere de alabar: en entenderme y conocerme, que yo soy Jehová, que hago misericordia, juicio y justicia en la tierra; porque estas cosas quiero, dice Jehová.",
    intro: "Ayer terminamos de rodillas, a los pies del Maestro. Y es desde allí, de rodillas, desde donde hoy comenzamos la parte más alta de toda la teología: el estudio de Dios mismo. Los teólogos la llaman teología propia, porque teología significa literalmente estudio o palabra acerca de Dios, theós[1], y esta es la parte que trata de Dios en sí mismo, de su ser, sus nombres y sus perfecciones.",
  },
  19: {
    versiculo: "Porque hay un solo Dios, y un solo mediador entre Dios y los hombres, Jesucristo hombre,",
    intro: "Ayer estudiamos la doctrina de Dios, y terminamos anunciando que hoy estudiaríamos a aquel que dijo: antes que Abraham fuese, yo soy. Hoy llegamos al centro de la fe cristiana. Todo lo que hemos aprendido en estas semanas converge aquí. Las Escrituras dan testimonio de él, como vimos en el camino de Emaús. El Antiguo Testamento lo espera, y el Nuevo lo manifiesta, lo proclama y lo explica, como vimos en los panoramas. Y el Dios que se reveló en la zarza como YO SOY se hizo carne y habitó entre nosotros.",
  },
  20: {
    versiculo: "que prediques la palabra; que instes a tiempo y fuera de tiempo; redarguye, reprende, exhorta con toda paciencia y doctrina.",
    intro: "Llegamos al día veinte. Hace diez días, en la lección once, comenzamos a estudiar la suficiencia de la Escritura en la historia del rey Josías y del libro hallado en el templo. Desde entonces hemos aprendido que la Escritura es suficiente, clara y se interpreta a sí misma; hemos establecido la disciplina de leerla entera; hemos dibujado el mapa de los dos testamentos; nos hemos sentado a los pies del Maestro; y hemos estudiado la doctrina de Dios y la persona de Cristo. Hoy vamos a hacer dos cosas. Primero, daremos los primeros pasos en la predicación, porque todo lo que se recibe de Dios debe compartirse. Y después repasaremos los diez días, para que nada de lo aprendido se pierda.",
  },
  21: {
    versiculo: "El siguiente día vio Juan a Jesús que venía a él, y dijo: He aquí el Cordero de Dios, que quita el pecado del mundo.",
    intro: "Hace dos días, en la lección diecinueve, estudiamos la persona de Cristo: el que dijo antes que Abraham fuese, yo soy, es verdadero Dios y verdadero hombre, una sola persona en dos naturalezas, y por eso el único mediador entre Dios y los hombres. Ayer dimos los primeros pasos en la predicación y repasamos los días once al veinte. Hoy abrimos el último tramo de diez lecciones del módulo uno con la pregunta que nace de la lección diecinueve: si ya sabemos quién es Cristo, debemos preguntar ahora qué hizo Cristo. La persona y la obra no se separan, porque el Hijo eterno no se hizo carne para ser contemplado desde lejos, sino para hacer lo que ningún otro podía hacer; y él mismo lo dijo: Porque el Hijo del Hombre no vino para ser servido, sino para servir, y para dar su vida en rescate por muchos. Marcos 10:45.",
  },
  22: {
    versiculo: "Pero cuando venga el Espíritu de verdad, él os guiará a toda la verdad; porque no hablará por su propia cuenta, sino que hablará todo lo que oyere, y os hará saber las cosas que habrán de venir.",
    intro: "Ayer estuvimos junto al Jordán y al pie de la cruz. Oímos a Juan el Bautista decir: he aquí el Cordero de Dios, que quita el pecado del mundo; y oímos al Cordero decir: consumado es. Aprendimos que la obra de Cristo está terminada, que nada se le puede añadir, y que el que murió vive siempre para interceder. Pero esa enseñanza deja abierta una pregunta muy práctica, que cualquier alumno honesto se hace tarde o temprano: si la obra se consumó hace casi dos mil años, en una colina fuera de Jerusalén, ¿cómo llega hasta mí? ¿Cómo pasa lo que Cristo hizo allá y entonces a mi corazón, aquí y ahora? ¿Cómo es que un hombre muerto en sus pecados llega a mirar al Cordero, a creer, a clamar Abba, Padre, y a vivir como redimido?",
  },
  23: {
    versiculo: "Crea en mí, oh Dios, un corazón limpio, Y renueva un espíritu recto dentro de mí.",
    intro: "En los dos últimos días hemos estudiado lo que Dios ha hecho por nosotros. El Hijo, como Cordero de Dios, consumó la obra en la cruz; el Espíritu de verdad la aplica en el corazón, convenciendo de pecado, regenerando, sellando y dando testimonio. Pero toda esa enseñanza supone una pregunta que todavía no hemos respondido con detalle: ¿quién es ese hombre por el cual el Cordero murió? ¿Qué es eso que el Cordero quita? ¿Y por qué el Espíritu tiene que convencer de pecado a un mundo que, en general, no se siente tan culpable? Nadie busca un Salvador mientras cree que no necesita salvación. Por eso la doctrina de hoy no es un paréntesis sombrío, sino la puerta por la que se entra al evangelio.",
  },
  24: {
    versiculo: "Justificados, pues, por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo;",
    intro: "Ayer bajamos con Jeremías a la casa del alfarero y con Pablo hasta el fondo del corazón humano. Aprendimos que el hombre es polvo con aliento de Dios, creado recto, y que buscó muchas perversiones; que el pecado es falla, deformación y rebelión; que entró por un hombre y alcanzó a todos, como culpa imputada y como corrupción heredada; que su raíz está en un corazón engañoso; y que su paga es la muerte. Si la lección de ayer fue una sala de hospital, la de hoy es la sala de un tribunal. Porque la pregunta que deja el diagnóstico del pecado no es solo cómo puede ser sanado el hombre, sino algo más urgente: cómo puede un culpable quedar en pie delante del Juez santo.",
  },
  25: {
    versiculo: "Y creyó a Jehová, y le fue contado por justicia.",
    intro: "Ayer nos detuvimos ante la pregunta de Job, ¿cómo se justificará el hombre con Dios?, y seguimos la respuesta que la Escritura da a lo largo de sus páginas: Dios justifica al impío que cree, por gracia, a causa de Cristo. En el centro de esa respuesta estaba un versículo del Génesis que los apóstoles citan tres veces, en Romanos cuatro, en Gálatas tres y en Santiago dos. Lo leímos en castellano, y quedó prometido que hoy volveríamos a él en la lengua en que fue escrito. Escúchalo una vez más.",
  },
  26: {
    versiculo: "aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo,",
    intro: "Ayer leímos en hebreo cinco palabras de Génesis: veheemín badonái, vayajshevéha lo tsedaqáh. Aprendimos las vocales por familias, la raíz y sus derivados, y las piezas pequeñas que el hebreo pega a sus palabras, y vimos que toda esa gramática estaba al servicio de una sola frase sobre la justicia que Dios cuenta al que cree. Hoy haremos con el griego del Nuevo Testamento algo parecido. En el día seis conociste el alfabeto griego, oíste hablar de los casos, del artículo y del aspecto de los verbos, y leíste palabra por palabra Juan uno, uno. Allí aprendiste, entre otras cosas, por qué theós va sin artículo en la frase y el Verbo era Dios. Hoy vamos un paso más adentro.",
  },
  27: {
    versiculo: "De igual manera, después que hubo cenado, tomó la copa, diciendo: Esta copa es el nuevo pacto en mi sangre, que por vosotros se derrama.",
    intro: "En los últimos tres días hemos estado junto a Abraham: en el veinticuatro lo vimos creer a Jehová, y le fue contado por justicia; en el veinticinco leímos esa frase en hebreo; y en el veintiséis, al leer Juan uno, veintinueve, volvimos a escuchar el eco de Moriah. Si seguimos leyendo Génesis quince después del versículo seis, descubrimos que aquella noche no terminó con la fe de Abraham, sino con un pacto.",
  },
  28: {
    versiculo: "para que si tardo, sepas cómo debes conducirte en la casa de Dios, que es la iglesia del Dios viviente, columna y baluarte de la verdad.",
    intro: "Ayer abrimos por dentro los pactos de Dios, y escuchamos la frase que los atraviesa todos: yo seré vuestro Dios, y vosotros seréis mi pueblo. Vimos que el propósito de los pactos es que Dios habite en medio de su pueblo, y terminamos en el aposento alto, con la copa del nuevo pacto en la sangre de Cristo. Hoy damos el paso siguiente. Si hay un nuevo pacto, hay un pueblo del nuevo pacto. Ese pueblo tiene un nombre en el Nuevo Testamento: la iglesia.",
  },
  29: {
    versiculo: "Y yo os digo: Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.",
    intro: "Ayer seguimos la historia de la iglesia de Éfeso, y vimos que la primera iglesia perseveraba en la doctrina de los apóstoles, en la comunión, en el partimiento del pan y en las oraciones. Hoy nos detenemos en la última. En el día veintidós, al estudiar al Espíritu de verdad, quedó dicho que volveríamos, en la lección sobre la oración, a unas palabras del Señor en Lucas. Ha llegado el día.",
  },
  30: {
    versiculo: "Todo aquel que viene a mí, y oye mis palabras y las hace, os indicaré a quién es semejante. Semejante es al hombre que al edificar una casa, cavó y ahondó y puso el fundamento sobre la roca; y cuando vino una inundación, el río dio con ímpetu contra aquella casa, pero no la pudo mover, porque estaba fundada sobre la roca.",
    intro: "Hemos llegado al día treinta. Ayer estudiamos la oración del que estudia, y terminamos con tres verbos del Señor: pedid, buscad, llamad. Hoy cerramos el primer módulo, mirando hacia atrás para ver qué hemos edificado y para prepararte para el examen.",
  },
  31: {
    versiculo: "Abre mis ojos, y miraré Las maravillas de tu ley.",
    intro: "El módulo uno ha quedado detrás de nosotros como un cimiento, no como un adorno. En el día treinta repasamos lo que habíamos puesto por base: la Palabra inspirada, el canon, el texto recibido, las primeras letras del hebreo y del griego, la hermenéutica que no inventa, y las doctrinas que la Escritura misma enseña acerca de Dios, de Cristo, del Espíritu, del hombre, del pecado y de la salvación. Al cerrar aquella lección dijimos que, presentado el examen, seguiríamos edificando. Hoy se abre el módulo dos, y el edificio que vamos a levantar es la lengua en que Dios quiso escribir la mayor parte de su Antiguo Testamento. No volvemos a enseñar el alefato como si no lo hubieras oído; el día cinco te lo dio letra por letra, y el día veinticinco te enseñó las vocales por familias y te dejó pendiente, de propósito, las reglas de las sílabas y el momento en que la qámets deja de leerse a para leerse o. Aquella promesa se cumple ahora, no en un cursillo ligero, sino con la seriedad de quien se sienta ante la Escritura como ante un doctorado: con paciencia, con precisión y con temor de Dios.",
  },
  32: {
    versiculo: "Y leían en el libro de la ley de Dios claramente, y ponían el sentido, de modo que entendiesen la lectura.",
    intro: "Ayer dimos nombre a las vocales. Aprendimos a ver la te de la qámets y la raya del pátaj, los dos puntos del tseré y el triángulo del segól, el jíreq, el jólem, el shúreq y el qibbúts, y dejamos anunciada, sin resolver del todo, la qámets que se lee o. Dijimos que esa resolución no es un presentimiento, sino una regla de sílabas. Hoy cumplimos esa promesa. Si el día treinta y uno nos enseñó a nombrar los signos que sostienen la letra, el día de hoy nos enseña a partir la palabra en las unidades de sonido que el oído hebreo realmente pronuncia, para que dejes de adivinar la pronunciación y empieces a leer con criterio.",
  },
  33: {
    versiculo: "La exposición de tus palabras alumbra; Hace entender a los simples.",
    intro: "Ayer partimos la palabra. Aprendimos a reconocer la sílaba abierta y la cerrada, a no adivinar la shevá, a no confundir los dos daguésh, y a leer kol con o cuando la regla lo pide. Hoy subimos un peldaño. No basta partir la palabra; hay que oír cómo las palabras se agrupan en el versículo. Los masoretas no solo puntualizaron las vocales: añadieron un sistema de acentos, los teameím, que sirven a un tiempo para marcar la sílaba tónica, para dividir el versículo en sus miembros de sentido, y para la cantilación, es decir, para el modo en que el texto se cantaba en la lectura pública. El día cinco te lo anunció en una frase. El día veinticinco te mostró el atnaj en Génesis quince, seis, separando lo que hizo Abram de lo que hizo Dios. Hoy vamos a caminar, acento a acento, el primer párrafo de la Biblia.",
  },
  34: {
    versiculo: "En el principio creó Dios los cielos y la tierra.",
    intro: "Tres días llevamos oyendo el primer versículo de la Biblia, y todavía no lo hemos agotado, ni lo agotaremos. Anteayer lo leímos vocal por vocal. Ayer, con sus pausas, y el atnaj nos detuvo bajo Elohím. Hoy entramos en la casa del nombre: el sustantivo hebreo, su género y su número. El eje sigue siendo Génesis uno, uno, y tres palabras de ese versículo nos bastan para una lección entera: Elohím, Dios; shamáyim, los cielos; érets, la tierra. No porque el hebreo se reduzca a tres ejemplos, sino porque, si aprendes a mirar estas tres con exactitud, habrás aprendido el modo en que esta lengua piensa el nombre, y habrás sido guardado, al mismo tiempo, de un peligro que el día cinco ya te señaló: el de convertir las letras y las formas en una especulación que la Escritura no enseña.",
  },
  35: {
    versiculo: "Y vio Dios que la luz era buena; y separó Dios la luz de las tinieblas.",
    intro: "Ayer entramos en la casa del nombre: el género, el singular, el dual, el plural, y aquellas tres palabras de Génesis uno, uno, Elohím, shamáyim y érets, oídas con más exactitud. Hoy nos ocupamos de lo que se pega a esa casa por fuera, las piezas pequeñas que el oído español casi no ve y que el hebreo no suelta. El artículo determinado, las preposiciones que se unen al nombre —be, le, ke—, y la conjunción vav, que sostiene el relato como un clavo de oro sostiene un dintel. Sin ellas, el versículo se deshace. Con ellas, el versículo anda.",
  },
  36: {
    versiculo: "Por la palabra de Jehová fueron hechos los cielos, Y todo el ejército de ellos por el aliento de su boca.",
    intro: "Ayer aprendimos lo que se pega al frente de la palabra: el artículo, las preposiciones inseparables y la vav. Hoy aprendemos lo que se pega, no por delante, sino por el costado, nombre con nombre, en una cadena que el hebreo no suelta y que el español, a menudo, traduce con un de. El temario llama a esta lección la cadena del sentido, y no es un adorno de título. En el hebreo bíblico, el peso teológico de una frase está, muchísimas veces, no en un adjetivo brillantemente elegido, sino en dos nombres unidos de tal modo que el segundo dice de quién o de qué es el primero. Romper esa cadena es, con frecuencia, romper el sentido.",
  },
  37: {
    versiculo: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
    intro: "Ayer aprendimos a no romper la cadena del nombre con el nombre: el estado constructo, rúaj Elohím, debar YHWH, ish Elohím, y el Salmo treinta y tres, seis, bidvar YHWH y verúaj piv. Hoy aprendemos otra unión, no menos teológica y no menos frecuente: la del que habla y la del que posee. El hebreo tiene pronombres que se tienen en pie por sí, como un yo o un tú que ocupan su propio lugar en la frase, y tiene sufijos que se pegan al final del nombre, y que dicen de quién es esa cosa, o a quién pertenece esa relación. El temario llama a esta lección los que hablan y los que poseen, y el título no es un adorno. En la Escritura, el yo más grave no es el del hombre que se afirma, sino el de Dios que se nombra, y el tuyo más santo no es el del que reclama un derecho, sino el del que es llamado, poseído y guardado.",
  },
  38: {
    versiculo: "En tu mano están mis tiempos; Líbrame de la mano de mis enemigos y de mis perseguidores.",
    intro: "Ayer oímos el yo que se tiene en pie y el tuyo que se pega al nombre: aní, Eloheykha, tsidqí, el Shemá, y la voz de Dios que dice _No temas, porque yo estoy contigo_. En ese mismo versículo había, ya, una pieza que dejamos anunciada: immkha, contigo, una preposición con sufijo. Hoy esa pieza pasa al centro, junto con otra que conoces desde Génesis uno, uno, y que el día treinta y uno y el treinta y cinco te presentaron sin agotarla: la partícula et, {H853}, la que señala el complemento directo definido y que, las más de las veces, el español no traduce con una palabra llena.",
  },
  39: {
    versiculo: "Inclinad vuestro oído, y venid a mí; oíd, y vivirá vuestra alma; y haré con vosotros pacto eterno, las misericordias firmes a David.",
    intro: "Ayer cerramos el recorrido por lo que rodea al nombre y lo enlaza dentro de la cláusula hebrea: las preposiciones con sufijo, que colocan la vida del creyente en la mano de Dios y bajo su amparo, y la partícula et, que señala sin ruido el objeto definido sobre el cual cae la acción del verbo. Con esa lección terminamos la primera gran sección del módulo dos: la fonología masorética y el sistema nominal. Hoy cruzamos un umbral decisivo. Antes de entrar mañana en la conjugación del verbo, necesitamos mirar el corazón mismo del léxico hebreo: la raíz de tres consonantes.",
  },
  40: {
    versiculo: "Y vio Dios todo lo que había hecho, y he aquí que era bueno en gran manera. Y fue la tarde y la mañana el día sexto.",
    intro: "Ayer entramos en el taller más íntimo de la lengua hebrea y aprendimos a ver el shóresh, la raíz de tres consonantes que engendra familias enteras de palabras, junto con la disciplina indispensable de no caer en la falacia etimológica. Hoy damos el paso que esa raíz estaba pidiendo a gritos: entramos en el verbo hebreo. Si los nombres nombran las cosas y las personas, el verbo es el músculo que mueve la historia de la redención. Desde la primera línea de la Escritura, Dios no se presenta como una idea inmóvil ni como un principio abstracto, sino como el Dios vivo que actúa, crea, habla, mira, llama, promete, juzga y salva.",
  },
};

export function aperturaDia(n: number): AperturaDia | null {
  return APERTURA[n] ?? null;
}
