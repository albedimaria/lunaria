import type { Explain } from './explain.it';

export const explainEs: Explain = {
  day: {
    title: 'Hoy, explicado',
    sections: { body: 'En el cuerpo', feel: 'Cómo podría sentirse', help: 'Qué ayuda', after: 'Qué viene después' },
    ovulation: (from, to) => `La ovulación se estima en un plazo de ${from} a ${to} días.`,
    period: (n, approximate) =>
      n === 0
        ? 'El próximo periodo se espera hoy.'
        : n === 1
          ? 'El próximo periodo se espera mañana.'
          : `El próximo periodo se espera en ${approximate ? 'unos ' : ''}${n} días.`,
    phase: (name) => `${name}: la guía completa`,
    signals: 'Las señales de hoy',
    moments: {
      primoGiorno: {
        title: 'Primer día de sangrado',
        lead: 'Empieza un ciclo nuevo.',
        body: [
          'Los estrógenos y la progesterona están bajos. Sin su apoyo, el revestimiento del útero se desprende y sale con la sangre.',
          'El útero se contrae para expulsarlo, por efecto de unas sustancias llamadas prostaglandinas. De estas contracciones vienen los cólicos.',
        ],
        feel: [
          'El dolor suele ser más fuerte unas 24 horas después de empezar el sangrado. Pueden sumarse cansancio y dolor de cabeza.',
          'La tensión de los días pasados puede empezar a aflojar.',
        ],
        help: ['Una bolsa de agua caliente envuelta en un paño y una noche sin compromisos.', 'Un analgésico de venta libre como el ibuprofeno, si ella lo puede tomar.'],
        after: ['El segundo día el sangrado suele ser más abundante. El dolor suele bajar en dos o tres días.'],
      },
      secondoGiorno: {
        title: 'El sangrado más abundante',
        lead: 'En promedio, el segundo día es el más intenso.',
        body: [
          'El útero sigue contrayéndose y eliminando el revestimiento. En toda la menstruación la pérdida promedio es de unas dos cucharadas de sangre.',
          'La FSH está un poco más alta. Con esta señal la hipófisis inicia en el ovario el crecimiento de nuevos folículos.',
        ],
        feel: ['Los cólicos pueden llegar a la espalda y a los muslos. Si el dolor le interrumpió el sueño, hoy puede tener poca energía.'],
        help: [
          'Calor, una caminata corta o algunas posturas de yoga, según lo que prefiera.',
          'Encárgate del mercado y de la cena. Revisa que en la casa haya toallas o tampones y analgésicos.',
        ],
        after: ['En los próximos días el sangrado y los cólicos suelen disminuir.'],
      },
      flussoCala: {
        title: 'El sangrado disminuye',
        lead: 'La parte más pesada suele haber pasado.',
        body: [
          'El útero ya eliminó gran parte del revestimiento y las contracciones bajan.',
          'En el ovario crecen varios folículos, las pequeñas bolsas que contienen los óvulos. Los estrógenos siguen bajos.',
        ],
        feel: [
          'Los cólicos suelen parar hacia el tercer día. El ánimo puede estar más tranquilo que en los días antes del sangrado.',
          'El cansancio puede durar un poco más, sobre todo si el sangrado fue abundante.',
        ],
        help: ['Una actividad suave para hacer juntos, como una caminata.', 'Comidas regulares y unas horas más de sueño.'],
        after: ['Cuando termina el sangrado, los estrógenos empiezan a subir. Muchas mujeres sienten que vuelve la energía.'],
      },
      ripresa: {
        title: 'La recuperación',
        lead: 'El sangrado terminó y el útero se reconstruye.',
        body: [
          'Los folículos producen cada vez más estrógenos. El revestimiento del útero, muy delgado después de la menstruación, vuelve a engrosarse.',
          'La progesterona sigue baja.',
        ],
        feel: ['Los cólicos y la hinchazón suelen haber pasado. Muchas mujeres reportan más energía y un ánimo estable, con diferencias amplias de una persona a otra.'],
        help: ['Propón la salida o la actividad que aplazaron la semana pasada.', 'Es un buen momento para planear juntos las próximas semanas.'],
        after: ['Un folículo se impone sobre los demás y se prepara para liberar el óvulo.'],
      },
      crescita: {
        title: 'Los estrógenos en aumento',
        lead: 'Un folículo está madurando más que los otros.',
        body: [
          'El folículo dominante produce la mayor parte de los estrógenos. La FSH baja y los demás folículos se reabsorben.',
          'El moco del cuello del útero aumenta y poco a poco se vuelve más transparente y elástico.',
        ],
        feel: ['La energía y el buen ánimo pueden ir en aumento. En muchas mujeres también puede crecer el deseo.'],
        help: ['Una salida de noche, una invitación a cenar, un poco de coqueteo.', 'Si tienen pendiente una conversación importante, estos días pueden ser adecuados.'],
        after: ['Cuando los estrógenos se mantienen altos unos dos días, la hipófisis responde con el pico de LH que lleva a la ovulación.'],
      },
      vigilia: {
        title: 'Hacia la ovulación',
        lead: 'Los estrógenos están cerca del máximo del ciclo.',
        body: [
          'Los estrógenos llegan al máximo cerca de un día y medio antes de la ovulación. Enseguida sube la LH, la hormona que hace salir el óvulo.',
          'El moco cervical es abundante y parecido a la clara de huevo. Estos días están entre los fértiles.',
        ],
        feel: ['Muchas mujeres se sienten con más energía y más seguras de sí mismas. En varios estudios el deseo es más alto en estos días.'],
        help: ['Dedícale una noche, con el celular lejos.', 'Hazle un cumplido preciso y deja que ella marque el ritmo.'],
        after: ['El día exacto de la ovulación se puede mover incluso en mujeres con ciclos regulares.'],
      },
      ovulazione: {
        title: 'Alrededor de la ovulación',
        lead: 'Alrededor de estos días el ovario libera el óvulo.',
        body: [
          'El óvulo sale unas 10 a 12 horas después del pico de LH y se puede fecundar durante 12 a 24 horas. La fecha de hoy es una estimación.',
          'Los estrógenos bajan rápido y la progesterona empieza a subir.',
        ],
        feel: [
          'Puede sentirse en forma y tener más deseo.',
          'Algunas mujeres notan un dolor sordo o una punzada en un lado del bajo vientre. Dura desde unos minutos hasta uno o dos días.',
        ],
        help: ['Tiempo para ustedes dos, sin una agenda llena.', 'Si siente la punzada, calor en el vientre y un analgésico de venta libre que ella pueda tomar.'],
        after: ['El folículo vacío se transforma en el cuerpo lúteo, que producirá progesterona durante unas dos semanas.'],
      },
      dopoOvulazione: {
        title: 'Después de la ovulación',
        lead: 'Empieza la segunda mitad del ciclo.',
        body: [
          'El cuerpo lúteo, formado a partir del folículo que liberó el óvulo, produce progesterona. La temperatura en reposo sube cerca de medio grado.',
          'El moco cervical se vuelve más denso. La ovulación pudo llegar tarde, así que los días fértiles pueden continuar.',
        ],
        feel: ['La energía suele seguir siendo buena. El deseo tiende a bajar mientras la progesterona aumenta.'],
        help: ['Un plan tranquilo, como una cena en casa o una película que escojan juntos.', 'Atención y cercanía, sin expectativas.'],
        after: ['La progesterona sigue subiendo y los estrógenos aumentan por segunda vez, menos que la primera.'],
      },
      luteale: {
        title: 'La progesterona en aumento',
        lead: 'El útero se prepara para un posible embarazo.',
        body: [
          'La progesterona hace que el revestimiento del útero sea grueso y rico en nutrientes. Los estrógenos también vuelven a subir.',
          'Las dos hormonas actúan sobre los senos, que pueden hincharse y ponerse sensibles.',
        ],
        feel: ['Suelen ser días tranquilos. Algunas mujeres se sienten un poco más lentas o tienen más apetito.'],
        help: ['Cocina algo sustancioso y propón una noche en casa.', 'El ejercicio regular puede reducir las molestias de los días antes del periodo.'],
        after: ['La progesterona llega al máximo entre 6 y 8 días después de la ovulación.'],
      },
      piccoLuteale: {
        title: 'La progesterona cerca del máximo',
        lead: 'La segunda mitad del ciclo está en su punto central.',
        body: [
          'El cuerpo lúteo trabaja a pleno ritmo y el revestimiento del útero está listo para recibir un óvulo fecundado.',
          'Sin un embarazo, en pocos días el cuerpo lúteo empezará a apagarse.',
        ],
        feel: ['Puede necesitar más calma. En algunas mujeres las molestias premenstruales empiezan ahora, con sensibilidad en los senos, hinchazón o cansancio.'],
        help: ['Unas ocho horas de sueño, menos café y menos sal.', 'Aligera la semana y asume una tarea que a ella le pese.'],
        after: ['Los estrógenos y la progesterona empiezan a bajar. Los días antes del periodo pueden traer algunas molestias.'],
      },
      premestruale: {
        title: 'Las hormonas en descenso',
        lead: 'El cuerpo lúteo se está apagando.',
        body: ['Sin un embarazo, los estrógenos y la progesterona bajan juntos. El cuerpo puede reaccionar con hinchazón, dolor en los senos o dolor de cabeza.'],
        feel: [
          'Pueden aparecer irritabilidad, tristeza o sueño ligero. Muchas mujeres no notan cambios de ánimo.',
          'Si está enojada, pregúntale el motivo y deja el ciclo fuera de la discusión.',
        ],
        help: ['Comidas pequeñas y frecuentes, menos sal, menos alcohol.', 'Escúchala antes de proponer una solución.'],
        after: ['Las hormonas siguen bajando hasta el sangrado. Los cólicos pueden empezar un poco antes.'],
      },
      ultimiGiorni: {
        title: 'Los últimos días antes del periodo',
        lead: 'Los estrógenos y la progesterona están casi en el mínimo.',
        body: ['El revestimiento del útero pierde su apoyo y se prepara para desprenderse. La FSH vuelve a subir de cara al ciclo siguiente.'],
        feel: ['Si tiene molestias premenstruales, estos pueden ser los días más pesados. El cansancio, la hinchazón y el sueño interrumpido son frecuentes.'],
        help: [
          'Revisa las provisiones: toallas o tampones, analgésicos, algo que le guste.',
          'Si suele tener cólicos fuertes, el médico le puede aconsejar tomar el analgésico uno o dos días antes del sangrado.',
        ],
        after: ['Las molestias premenstruales suelen pasar a los pocos días de empezar el sangrado.'],
      },
      attesa: {
        title: 'El periodo está cerca',
        lead: 'El sangrado podría empezar en cualquier momento.',
        body: ['El descenso de los estrógenos y la progesterona es casi completo y el revestimiento del útero está por desprenderse. El inicio se puede mover unos días.'],
        feel: ['Puede sentir los primeros cólicos o pesadez en el bajo vientre. La hinchazón suele ser mayor el primer día de sangrado.'],
        help: ['Ten lista la bolsa de agua caliente.', 'Si tienen un compromiso fuera de casa, lleva lo que ella pueda necesitar.'],
        after: ['El primer día de sangrado empieza un ciclo nuevo. Regístralo en Lunaria para actualizar la previsión.'],
      },
      ritardo: {
        title: 'Unos días de retraso',
        lead: 'El ciclo puede variar de un mes a otro.',
        body: [
          'Un retraso se debe a menudo a una ovulación que llegó más tarde de lo previsto. La segunda mitad del ciclo varía menos que la primera.',
          'El estrés también puede mover las fechas.',
        ],
        feel: ['Las molestias premenstruales pueden durar más. La espera misma puede causar ansiedad, sobre todo si un embarazo es posible.'],
        help: ['Pregúntale cómo está y deja que ella decida si quiere hablar del tema.', 'Si un embarazo es posible, la mayoría de las pruebas se pueden hacer desde el primer día de retraso.'],
        after: ['El sangrado puede llegar en los próximos días. Cuando empiece, regístralo en Lunaria.'],
      },
      ritardoLungo: {
        title: 'Más de una semana de retraso',
        lead: 'La estimación de Lunaria para este ciclo ya no es confiable.',
        body: [
          'La ovulación pudo llegar muy tarde o no ocurrir. Otras causas son un embarazo, el estrés y un cambio de peso importante.',
          'Si el periodo empezó y no lo registraste, lo puedes agregar desde el calendario.',
        ],
        feel: ['Puede estar preocupada, o tranquila si para ella los retrasos son habituales.'],
        help: [
          'Si un embarazo es posible, es momento de hacer una prueba. Acompáñala, sea cual sea el resultado.',
          'Un médico puede ayudar si los ciclos se vuelven irregulares o pasan a menudo de 35 días.',
        ],
        after: ['Después de tres meses sin menstruación hace falta una consulta.'],
      },
      ormonale: {
        title: 'Con un anticonceptivo hormonal',
        lead: 'Las hormonas se mantienen más estables a lo largo del mes.',
        body: ['La píldora, el anillo y el parche suelen impedir la ovulación. Las fases del ciclo natural no aplican, así que Lunaria no estima qué pasa día a día.'],
        feel: ['El ánimo y la energía dependen sobre todo de sus días: sueño, trabajo, estrés. Los ánimos que registras en Lunaria ayudan a reconocer posibles patrones.'],
        help: [
          'Pregúntale cómo está sin suponer que se debe a las hormonas.',
          'Si desde que empezó el anticonceptivo nota cambios de ánimo o dolor de cabeza, lo puede hablar con su médico.',
        ],
        after: ['Con muchos métodos el sangrado llega en la semana de pausa. Con otros puede ser irregular o no aparecer.'],
      },
      ormonaleFlusso: {
        title: 'Los días de sangrado',
        lead: 'Con un anticonceptivo hormonal el sangrado sigue a la pausa.',
        body: ['Con la píldora, el anillo y el parche, el sangrado llega en los días sin hormonas. Con otros métodos puede aparecer de forma irregular.'],
        feel: ['Puede tener cólicos, aunque en algunas mujeres la píldora reduce el dolor menstrual. El dolor de cabeza está entre los efectos secundarios más comunes.'],
        help: ['Calor en el vientre, descanso y un analgésico de venta libre que ella pueda tomar.', 'Encárgate de los oficios de hoy.'],
        after: ['Después de la pausa retoma el anticonceptivo. Las píldoras olvidadas al inicio del paquete aumentan mucho la probabilidad de un embarazo.'],
      },
      ormonaleRitardo: {
        title: 'El sangrado no llegó',
        lead: 'Con un anticonceptivo hormonal el sangrado puede faltar.',
        body: ['La falta de sangrado es común en los primeros meses con la píldora. Con el implante y la inyección puede durar más tiempo. La fecha prevista por Lunaria se basa solo en los ciclos registrados.'],
        feel: ['La falta de sangrado le puede preocupar, aunque haya usado bien el anticonceptivo.'],
        help: ['Si olvidó píldoras o tuvo vómito o diarrea, una prueba de embarazo aclara la duda.', 'El farmaceuta o el médico le pueden decir cómo seguir.'],
        after: ['Si vuelve a pasar y ella no lo esperaba, conviene hablarlo con el médico.'],
      },
    },
  },

  hormones: {
    title: 'Las hormonas, día a día',
    typical: (length) => `Patrón típico en un ciclo de ${length} días. Los valores de ella pueden ser distintos: la app no los mide.`,
    scale: 'Cada hormona tiene su propia escala. Las alturas de dos curvas no se pueden comparar.',
    names: { fsh: 'FSH', estrogeni: 'Estrógenos', lh: 'LH', progesterone: 'Progesterona' },
    trend: { basso: 'nivel bajo', sale: 'en aumento', massimo: 'en el máximo', scende: 'en descenso', intermedio: 'nivel medio' },
    today: (day) => `Hoy, día ${day}`,
    late: 'Hoy está más allá del último día previsto de este ciclo, así que no aparece en la curva.',
    hormonal: 'Este es un ciclo natural. Con un anticonceptivo hormonal, las hormonas de ella siguen un patrón distinto.',
    chart: (length) =>
      `Gráfico de un ciclo típico de ${length} días. La FSH está un poco más alta al inicio y tiene un pico a mitad del ciclo. Los estrógenos llegan al máximo poco antes de la ovulación y vuelven a subir en parte en la segunda mitad. La LH tiene un solo pico, justo antes de la ovulación. La progesterona sube después de la ovulación y baja antes del sangrado.`,
  },

  signals: {
    title: 'Las señales, explicadas',
    intro: 'Causas, duración habitual, remedios y motivos para consultar a un médico.',
    sections: { causes: 'A qué se debe', duration: 'Cuánto suele durar', help: 'Qué ayuda', doctor: 'Cuándo consultar a un médico' },
    others: 'Las otras señales',
    hormonal: 'Con un anticonceptivo hormonal, las causas y los tiempos ligados a las fases naturales no aplican. El resto de la guía sigue siendo útil.',
    texts: {
      dolori: {
        lead: 'Los cólicos menstruales son muy comunes y suelen pasar en pocos días.',
        causes: [
          'Durante la menstruación el útero se contrae para eliminar el revestimiento. Lo hacen contraerse las prostaglandinas. Algunas mujeres producen más y sus cólicos son más dolorosos.',
          'A veces el dolor tiene otro origen, como endometriosis, adenomiosis, miomas o un dispositivo intrauterino de cobre.',
          'Una punzada en un lado a mitad del ciclo puede venir de la ovulación.',
        ],
        duration: [
          'Los cólicos empiezan con el sangrado o poco antes. Son más fuertes después de unas 24 horas y bajan en dos o tres días.',
          'El dolor de la ovulación dura desde unos minutos hasta uno o dos días.',
        ],
        help: [
          'Calor en el vientre, un baño tibio, un masaje suave en el abdomen o la espalda.',
          'Movimiento suave, como caminar o hacer yoga.',
          'Un analgésico de venta libre, por ejemplo ibuprofeno o acetaminofén, si ella lo puede tomar. En caso de duda, el farmaceuta la puede orientar.',
        ],
        doctor: [
          'Si el dolor empeora con el tiempo, impide las actividades normales o aparece en las relaciones o al ir al baño.',
          'Si el sangrado se vuelve más abundante o irregular, o hay sangrado entre un periodo y otro.',
          'El mismo día, si el dolor es repentino y muy fuerte, si no cede con analgésicos o si hay fiebre.',
        ],
      },
      testa: {
        lead: 'El dolor de cabeza puede seguir el ciclo, sobre todo en mujeres con migraña.',
        causes: [
          'Poco antes del sangrado los estrógenos bajan rápido y esto puede desencadenar un ataque. Más de la mitad de las migrañas en las mujeres llega antes, durante o después de la menstruación.',
          'También influyen saltarse comidas, dormir poco, el estrés, el alcohol y el exceso de cafeína.',
        ],
        duration: ['Una migraña dura desde unas horas hasta uno o dos días. Un dolor de cabeza común puede durar desde media hora hasta varios días.'],
        help: [
          'Un cuarto oscuro y silencioso, agua, un paño frío en la frente.',
          'Acetaminofén o ibuprofeno con los primeros síntomas, si ella los puede tomar. Usarlos más de diez días al mes puede causar más dolores de cabeza.',
          'Un diario de los ataques. Los días que registras en Lunaria le pueden ayudar a completarlo.',
        ],
        doctor: [
          'Si los ataques son frecuentes, duran mucho o afectan el trabajo y la vida diaria.',
          'Si antes del ataque ve destellos o líneas en zigzag, o siente hormigueo. Es el aura, y quien la tiene debe contárselo al médico antes de usar la píldora combinada.',
          'Llama de inmediato a los servicios de emergencia si el dolor es repentino y extremo. Haz lo mismo si hay debilidad, confusión, dificultad para hablar, pérdida de la visión, o fiebre alta con rigidez en el cuello.',
        ],
      },
      stanchezza: {
        lead: 'Una baja de energía antes y durante el sangrado es frecuente.',
        causes: [
          'En los días antes del periodo, el cansancio es una de las molestias premenstruales más comunes. Durante el sangrado influyen el dolor y las noches interrumpidas.',
          'Un sangrado muy abundante puede llevar con el tiempo a una falta de hierro. Dormir poco, el estrés y otras enfermedades pueden dar la misma molestia en cualquier momento del mes.',
        ],
        duration: ['El cansancio ligado al ciclo aparece en los últimos días antes del sangrado, a veces una o dos semanas antes. Suele pasar a los pocos días de su inicio.'],
        help: [
          'Horarios de sueño regulares, de seis a nueve horas por noche.',
          'Ejercicio constante y comidas regulares.',
          'Menos compromisos en esos días. Asume un oficio de la casa sin esperar a que te lo pida.',
        ],
        doctor: [
          'Si lleva unas semanas cansada sin un motivo claro o si el cansancio limita la vida diaria.',
          'Si tiene sangrado abundante y está pálida, le falta el aire o siente el corazón acelerado. Un examen de sangre puede mostrar una anemia.',
          'Si además pierde peso o tiene el ánimo bajo, o si ronca y se despierta sin aire.',
        ],
      },
      sonno: {
        lead: 'Antes del periodo el sueño se puede volver más ligero.',
        causes: [
          'En la última parte del ciclo cambian las hormonas y el sueño puede ser menos profundo. La ansiedad, los cólicos y la sensibilidad en los senos la pueden despertar.',
          'También influyen la cafeína, el alcohol, el ruido y un cuarto demasiado caliente.',
        ],
        duration: [
          'Los problemas de sueño ligados al ciclo suelen aparecer en la semana antes del sangrado y terminan poco después de su inicio.',
          'Si duran tres meses o más, se habla de insomnio crónico.',
        ],
        help: [
          'La misma hora para despertarse todos los días y una hora tranquila antes de dormir, sin pantallas.',
          'Nada de café, té o alcohol en las seis horas antes de acostarse.',
          'Un cuarto fresco, oscuro y silencioso. Si duermen juntos, adapta también tus horarios.',
        ],
        doctor: [
          'Si los nuevos hábitos no bastan, si el problema dura desde hace meses o si de día le cuesta trabajar y concentrarse.',
          'Si junto con el mal sueño hay tristeza o ansiedad fuertes antes del periodo. Si habla de hacerse daño, quédate con ella y llama de inmediato a los servicios de emergencia.',
        ],
      },
      gonfiore: {
        lead: 'El abdomen tenso antes y al inicio del sangrado es común.',
        causes: [
          'En estos días el cuerpo puede retener más líquidos. En un estudio con 62 mujeres la sensación fue más fuerte el primer día de sangrado y más leve en la semana después de la menstruación.',
          'Fuera de estos días la causa más frecuente son los gases, por la comida, el estreñimiento o una intolerancia.',
        ],
        duration: ['Puede empezar una o dos semanas antes del sangrado. Suele pasar a los pocos días de su inicio.'],
        help: [
          'Menos sal, gaseosas y alcohol. Agua suficiente.',
          'Comidas pequeñas y frecuentes, con calma.',
          'Una caminata después de la cena y ropa cómoda. Evita los comentarios sobre su abdomen.',
        ],
        doctor: [
          'Si la hinchazón es frecuente, unos doce días o más al mes, o no pasa. Lo mismo si se siente llena enseguida, tiene dolor en el bajo vientre u orina más seguido. Las causas posibles son muchas y una consulta permite distinguirlas.',
          'Si pierde peso sin querer o nota sangre en las heces.',
          'De inmediato, si el dolor es repentino y fuerte, si vomita o si no puede orinar ni evacuar.',
        ],
      },
      nausea: {
        lead: 'Pueden acompañar los cólicos en los primeros días de sangrado.',
        causes: [
          'Las prostaglandinas que contraen el útero también actúan sobre el estómago y el intestino. Por eso con los cólicos pueden llegar náuseas, estreñimiento o diarrea.',
          'Fuera del periodo las causas son muchas: un virus, algo que comió, un medicamento, la migraña, la ansiedad. También un embarazo.',
        ],
        duration: [
          'Cuando dependen de los cólicos siguen sus tiempos: son más probables el primer día y pasan en dos o tres.',
        ],
        help: [
          'Aire fresco, agua a sorbos pequeños, una aromática de jengibre o de menta.',
          'Comidas pequeñas y sencillas. Es mejor evitar los fritos y los olores fuertes en la cocina.',
          'Si necesita un analgésico, pregunten en la farmacia cuál es adecuado para un estómago sensible.',
        ],
        doctor: [
          'Si duran más de unos días o vuelven con frecuencia.',
          'Si el periodo está retrasado: una prueba de embarazo aclara la duda.',
          'De inmediato, si tiene un dolor fuerte en el abdomen con el periodo retrasado, si vomita sangre o si no logra beber.',
        ],
      },
      schiena: {
        lead: 'Los cólicos pueden extenderse a la parte baja de la espalda y a los muslos.',
        causes: [
          'Durante el sangrado el dolor del útero puede sentirse también en la espalda.',
          'La endometriosis y los miomas pueden dar un dolor parecido, a veces lejos de la menstruación.',
          'El motivo puede ser más simple, como un esfuerzo, una postura mantenida mucho tiempo o un colchón incómodo.',
        ],
        duration: [
          'El dolor ligado al periodo sigue los cólicos y baja en dos o tres días.',
          'Un dolor de espalda común suele mejorar en pocas semanas.',
        ],
        help: [
          'Calor en la zona adolorida y un masaje suave, si le gusta.',
          'Movimiento suave: caminar ayuda más que quedarse en cama.',
          'Encárgate tú del mercado y de lo pesado en estos días.',
        ],
        doctor: [
          'Si no mejora en pocas semanas, empeora de noche o aparece con pérdida de peso sin motivo.',
          'Si vuelve cada mes y le impide sus actividades normales.',
          'De inmediato, si tiene las piernas débiles o dormidas, pierde sensibilidad alrededor de los genitales o le cuesta controlar la vejiga y el intestino.',
        ],
      },
      seno: {
        lead: 'Antes del periodo los senos pueden ponerse tensos, pesados y sensibles.',
        causes: [
          'Lo provocan los cambios hormonales de la segunda mitad del ciclo. La molestia suele afectar los dos lados y puede llegar hasta la axila.',
          'El mismo síntoma puede aparecer con la píldora o al inicio de un embarazo.',
        ],
        duration: [
          'Puede empezar hasta dos semanas antes del sangrado y pasa cuando termina la menstruación.',
        ],
        help: [
          'Un brasier de la talla correcta, uno suave también de noche si ella lo prefiere.',
          'Un analgésico de venta libre, si puede tomarlo.',
          'Un abrazo puede dolerle. Pregúntale cómo prefiere.',
        ],
        doctor: [
          'Si siente una bolita, si la piel se hunde o si el pezón cambia de forma o suelta líquido.',
          'Si el dolor está siempre en el mismo punto o no sigue el ciclo.',
          'De inmediato, si el seno está hinchado, caliente y rojo y ella tiene fiebre.',
        ],
      },
      acne: {
        lead: 'Los granitos antes del periodo son frecuentes también después de la adolescencia.',
        causes: [
          'Las hormonas del ciclo influyen en la grasa de la piel. En un estudio con 400 mujeres, el 44% notaba que la piel empeoraba en los días antes de la menstruación.',
          'El síndrome de ovario poliquístico también puede causar acné, a menudo con ciclos irregulares.',
          'Las investigaciones no han demostrado que dependa de la falta de higiene.',
        ],
        duration: [
          'El empeoramiento ligado al ciclo suele empezar en la semana antes del sangrado. Los tratamientos piden paciencia y se evalúan después de unos tres meses.',
        ],
        help: [
          'Un limpiador suave dos veces al día, sin frotar.',
          'Peróxido de benzoílo o ácido salicílico, con el consejo de la farmacia.',
          'Ningún comentario sobre su piel, ni siquiera para sugerir un remedio. Si ella habla de eso, escucha.',
        ],
        doctor: [
          'Si los granitos son profundos, duelen o dejan cicatrices.',
          'Si los productos de venta libre no bastan después de tres meses.',
          'Si su piel la hace sentir mal o la lleva a evitar a los demás.',
        ],
      },
      voglie: {
        lead: 'En los días antes del periodo el apetito puede aumentar o cambiar.',
        causes: [
          'Los antojos están entre los síntomas conocidos del síndrome premenstrual. La causa precisa no está clara.',
          'Una revisión de 15 grupos de datos encontró que en la segunda mitad del ciclo las mujeres comen en promedio unas 168 calorías más al día. Los autores advierten que los estudios miden de formas distintas.',
        ],
        duration: [
          'Suelen aparecer en la semana antes del sangrado y terminan poco después de su inicio.',
        ],
        help: [
          'Comidas pequeñas y regulares, con una merienda si pasan más de tres horas.',
          'Ten en casa lo que le gusta, junto con algo sustancioso.',
          'Ninguna broma sobre cuánto o qué come.',
        ],
        doctor: [
          'Si a veces come grandes cantidades con la sensación de no poder parar.',
          'Si la relación con la comida o con su cuerpo la hace sufrir, en cualquier momento del mes.',
        ],
      },
    },
  },

  revised: (date) => `Textos revisados el ${date}. Ningún médico los ha controlado.`,
};
