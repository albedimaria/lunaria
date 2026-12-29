import type { Library } from './library.it';

export const libraryEs: Library = {
  title: 'Biblioteca',
  note: 'Menstruación, dolor, fertilidad, sexo, productos y mitos, explicados con sus fuentes.',
  search: 'Busca un tema',
  clearSearch: 'Borrar la búsqueda',
  results: (n) => (n === 1 ? 'Un artículo encontrado' : `${n} artículos encontrados`),
  noResults: 'Ningún artículo contiene estas palabras. Prueba con un solo término.',
  saved: 'Guardados',
  save: 'Guardar el artículo',
  unsave: 'Quitar de guardados',
  more: 'Sobre el mismo tema',
  topics: {
    basi: { title: 'Lo básico', note: 'Para leer primero.' },
    dolore: { title: 'Dolor y enfermedades', note: 'Cólicos, endometriosis, adenomiosis, miomas, ovario poliquístico.' },
    premestruo: { title: 'Antes del periodo', note: 'Síndrome premenstrual, trastorno disfórico, cómo hablar del tema.' },
    fertilita: { title: 'Fertilidad y anticoncepción', note: 'Días fértiles, pruebas, métodos, anticoncepción de emergencia.' },
    sesso: { title: 'Sexo y ciclo', note: 'Deseo, menstruación, dolor, infecciones.' },
    prodotti: { title: 'Flujo y productos', note: 'Qué es normal, qué escoger, qué evitar.' },
    benessere: { title: 'Sueño, comida y movimiento', note: 'Qué ayuda y qué tan sólida es la evidencia.' },
    miti: { title: 'Mito o realidad', note: 'Dieciséis creencias comunes, verificadas.' },
    glossario: { title: 'Glosario', note: 'Las palabras que encuentras en los artículos y en el consultorio.' },
  },
  evidenceTitle: 'Qué tan sólida es la evidencia',
  evidenceNote: 'El nivel es una valoración nuestra, basada en las fuentes al final de la página.',
  evidence: { buone: 'Evidencia buena', limitate: 'Evidencia limitada', assenti: 'Sin evidencia' },
  verdict: { mito: 'Mito', fatto: 'Realidad', inParte: 'En parte' },
  articles: {
    mestruazione: {
      title: 'Qué es la menstruación',
      lead: 'Es el revestimiento del útero que se desprende y sale, junto con sangre, cerca de una vez al mes.',
      sections: [
        {
          title: 'Por qué ocurre',
          text: [
            'En la primera parte del ciclo los estrógenos hacen crecer el revestimiento del útero, que se llama endometrio. Después de la ovulación la progesterona lo deja listo para recibir un óvulo fecundado.',
            'Si no empieza un embarazo, las dos hormonas bajan. El endometrio ya no hace falta, se desprende y el útero lo expulsa al contraerse.',
          ],
        },
        {
          title: 'Cuándo empieza y cuándo termina',
          text: [
            'La primera menstruación llega en promedio hacia los 12 años y puede aparecer entre los 8 y los 15. La última suele ocurrir entre los 45 y los 55, con la menopausia.',
            'Durante el embarazo la menstruación se detiene.',
          ],
        },
        {
          title: 'Cómo se cuenta el ciclo',
          text: [
            'El día 1 es el primer día de sangrado. El ciclo dura hasta el día anterior al siguiente sangrado.',
            'El promedio es de unos 28 días. Para el servicio de salud inglés es común una duración entre 21 y 35. Otras fuentes consideran normal la que está entre 24 y 38.',
          ],
        },
      ],
    },
    durata: {
      title: 'Cuánto dura y cuánta sangre se pierde',
      lead: 'El sangrado dura de 2 a 7 días, por lo general unos 5. Los dos primeros son los más abundantes.',
      sections: [
        {
          title: 'La cantidad',
          text: [
            'En toda la menstruación se pierden entre 20 y 90 mililitros de sangre, es decir, de una a cinco cucharadas. Muchas veces la sensación es de perder mucho más, porque la sangre está mezclada con otros líquidos y tejido.',
          ],
        },
        {
          title: 'El color',
          text: ['La sangre es de un rojo vivo cuando el sangrado es intenso. Puede ser rosada o marrón al inicio y al final, cuando sale más despacio.'],
        },
        {
          title: 'Cuándo es demasiado',
          text: [
            'El sangrado se considera abundante si tiene que cambiarse la toalla o el tampón cada una o dos horas, si dura más de 7 días, si salen coágulos de más de 2,5 centímetros o si la sangre mancha la ropa y las sábanas.',
            'Con el tiempo un sangrado abundante puede llevar a una anemia, con cansancio y falta de aire. Conviene hablarlo con un médico, porque hay tratamientos.',
          ],
        },
      ],
    },
    cambio: {
      title: 'Toallas, tampones y copa: cada cuánto se cambian',
      lead: 'Cada producto recoge la sangre de una forma distinta y tiene sus tiempos.',
      sections: [
        {
          title: 'La toalla higiénica',
          text: ['Se pega a los panties y absorbe la sangre fuera del cuerpo. Se cambia cada pocas horas, más seguido en los días intensos. Hay tallas más largas para la noche.'],
        },
        {
          title: 'El tampón',
          text: [
            'Es un pequeño cilindro de algodón o viscosa que se introduce en la vagina y absorbe la sangre allí. Se saca halando el hilo.',
            'Se cambia cada 4 a 8 horas y no debe quedarse más de 8 horas. Se escoge la absorción más baja que sirva para el sangrado, para reducir el riesgo de shock tóxico.',
            'Para orinar no hace falta sacarlo, porque la orina sale por otra abertura.',
          ],
        },
        {
          title: 'La copa menstrual',
          text: ['Es de silicona o caucho, se introduce en la vagina y recoge la sangre. Se vacía y se enjuaga al menos cada 12 horas. Al final del periodo se hierve y se guarda para el siguiente.'],
        },
        {
          title: 'La ropa interior menstrual',
          text: ['Tiene una capa absorbente cosida por dentro. Muchas prendas se usan un día entero y se lavan.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Pregúntale qué producto usa, con marca y talla, y ten una reserva en tu casa. Una caneca con tapa en el baño le resuelve un problema que tal vez nunca te ha mencionado.'],
        },
      ],
    },
    'perche-male': {
      title: 'Por qué duele',
      lead: 'Para desprender su revestimiento el útero se contrae, y la contracción puede doler.',
      sections: [
        {
          title: 'Qué pasa',
          text: [
            'El útero es un músculo. Cuando se contrae con fuerza presiona los vasos sanguíneos cercanos y por un momento recibe menos oxígeno: de ahí viene el dolor.',
            'Las prostaglandinas dirigen las contracciones. Quien produce más siente cólicos más fuertes.',
          ],
        },
        {
          title: 'Cómo se siente',
          text: ['El dolor puede llegar por oleadas o ser constante. Empieza en el bajo vientre y puede extenderse a la espalda y a los muslos. A veces se suman náuseas, dolor de cabeza o diarrea.'],
        },
        {
          title: 'Qué tan común es',
          text: ['Más de la mitad de las mujeres tiene algún dolor durante el periodo. Según el Manual MSD, en al menos tres de cada diez los cólicos interfieren con la vida diaria.'],
        },
        {
          title: 'Qué ayuda',
          text: ['Una bolsa de agua caliente, un baño caliente, un masaje, movimiento suave y un analgésico adecuado para ella. El artículo sobre el dolor menstrual explica cuándo hace falta un médico.'],
        },
      ],
    },
    normale: {
      title: 'Qué es normal y qué no',
      lead: 'Lo normal tiene márgenes amplios. Importan sobre todo los cambios frente a lo habitual en ella.',
      sections: [
        {
          title: 'Está dentro de lo normal',
          text: [
            'Un ciclo de entre 21 y 35 días, con diferencias de algunos días de un mes a otro. Algunas fuentes llegan a 38. Un sangrado de 2 a 7 días.',
            'Cólicos que pasan en dos o tres días y ceden con calor o analgésicos. Sangre marrón al inicio o al final.',
          ],
        },
        {
          title: 'Amerita una consulta',
          text: [
            'Ciclos de menos de 21 días o de más de 35, o tres menstruaciones seguidas que no llegan.',
            'Un sangrado que dura más de 7 días o la obliga a cambiarse cada una o dos horas.',
            'Un dolor que le impide trabajar, estudiar o dormir, o que empeora con los meses.',
            'Sangrado entre un periodo y otro o después de una relación: hay que revisarlo en todos los casos.',
          ],
        },
        {
          title: 'Necesita ayuda inmediata',
          text: ['Un dolor fuerte en el abdomen con el periodo retrasado, sobre todo si se suman sangrado o desmayo. Puede ser un embarazo fuera del útero.'],
        },
        {
          title: 'Por qué puede faltar un periodo',
          text: ['Las causas más comunes son embarazo, estrés, cambios de peso, demasiado ejercicio, anticonceptivos hormonales, problemas de tiroides, ovario poliquístico y cercanía de la menopausia.'],
        },
      ],
    },
    pillola: {
      title: 'Qué cambia con la píldora',
      lead: 'La píldora combinada bloquea la ovulación. Las fases naturales del ciclo dejan de darse.',
      sections: [
        {
          title: 'El sangrado de la pausa',
          text: [
            'Con muchas píldoras se toman 21 pastillas y luego se hace una pausa de 7 días, o se pasa a pastillas sin hormonas. En esos días suele llegar un sangrado.',
            'Lo provoca la baja de las hormonas que contienen las pastillas. Se parece a una menstruación, a menudo más ligera y menos dolorosa.',
            'Algunas mujeres acortan la pausa o la omiten, de acuerdo con el médico o el farmaceuta.',
          ],
        },
        {
          title: 'Cuándo protege',
          text: [
            'Si se empieza en los primeros cinco días del ciclo, protege de inmediato. Si se empieza más tarde, hacen falta 7 días y mientras tanto hay que usar condón.',
            'Vomitar en las 3 horas siguientes a la pastilla, tener diarrea por más de 24 horas y algunos medicamentos pueden reducir su efecto. Las instrucciones del empaque y el farmaceuta indican qué hacer.',
          ],
        },
        {
          title: 'Qué no hace',
          text: ['No protege de las infecciones de transmisión sexual. No causa infertilidad: al suspenderla la fertilidad vuelve, por lo general en cerca de un mes.'],
        },
        {
          title: 'La minipíldora',
          text: ['Contiene solo progestágeno. Con esta píldora el sangrado puede volverse irregular, más ligero o desaparecer.'],
        },
        {
          title: 'En Lunaria',
          text: ['Si ella usa un anticonceptivo hormonal, activa la opción en Ajustes. La app deja de estimar la ovulación y las fases.'],
        },
      ],
    },
    incinta: {
      title: 'Cuándo puede quedar embarazada',
      lead: 'El embarazo es más probable en los días alrededor de la ovulación. Ningún día del ciclo lo descarta por completo.',
      sections: [
        {
          title: 'Por qué justo esos días',
          text: [
            'El óvulo vive como máximo 24 horas. Los espermatozoides pueden sobrevivir en el cuerpo hasta 7 días, así que una relación anterior a la ovulación puede llevar a un embarazo.',
            'La ovulación suele ocurrir de 10 a 16 días antes de la siguiente menstruación.',
          ],
        },
        {
          title: 'Por qué no se puede prever con certeza',
          text: [
            'La ovulación se mueve incluso en mujeres con ciclos regulares. En un estudio con 221 mujeres, solo en el 30% los días fértiles caían todos entre el día 10 y el día 17.',
            'Las fechas en Lunaria son estimaciones y no sirven para evitar un embarazo.',
          ],
        },
        {
          title: 'Durante la menstruación',
          text: ['Es posible, aunque menos probable. Con un ciclo corto la ovulación puede llegar pocos días después del final del sangrado, y los espermatozoides pueden seguir allí.'],
        },
        {
          title: 'Si no están buscando un hijo',
          text: ['Hace falta un método anticonceptivo todos los días del mes. La anticoncepción es asunto de los dos: infórmate, pregunta, comparte los gastos.'],
        },
      ],
    },
    'non-dire': {
      title: 'Qué evitar decir',
      lead: 'Algunas frases cierran la conversación. Otras la abren.',
      sections: [
        {
          title: '«¿Tienes el periodo?», en plena discusión',
          text: ['Desvía la atención de lo que ella dice hacia su cuerpo. El motivo de su enojo sigue siendo válido en cualquier día del mes. Responde al contenido.'],
        },
        {
          title: '«A todas las mujeres les pasa»',
          text: ['El dolor cambia mucho de una persona a otra. Es mejor preguntar: «¿Qué tan fuerte es hoy?».'],
        },
        {
          title: '«Estás en esos días del mes»',
          text: ['El ánimo antes del periodo varía mucho. En una revisión de 47 estudios, solo el 14,9% relacionaba el ánimo negativo únicamente con la fase premenstrual.'],
        },
        {
          title: '«La app dice que…»',
          text: ['Las previsiones son promedios. Úsalas para organizarte tú, y deja que ella cuente cómo está.'],
        },
        {
          title: 'Qué decir',
          text: [
            '«¿Quieres compañía o prefieres estar tranquila?» «¿Quieres que me encargue yo esta noche?» «¿Qué te ayudó la última vez?»',
            'En un estudio sobre el síndrome premenstrual, las parejas que habían hablado del tema con una psicóloga reportaban más comprensión y una mejor relación.',
          ],
        },
      ],
    },
    dismenorrea: {
      title: 'Dolor menstrual',
      lead: 'Los médicos lo llaman dismenorrea. Cuando limita la vida diaria amerita una consulta.',
      sections: [
        {
          title: 'Dos tipos',
          text: [
            'La dismenorrea primaria depende de las contracciones del útero y no esconde una enfermedad. Suele aparecer en los primeros años de menstruación y tiende a aliviarse con la edad.',
            'La secundaria tiene una causa precisa, como endometriosis, adenomiosis o miomas. A menudo empieza más tarde y empeora con el tiempo.',
          ],
        },
        {
          title: 'Los tiempos',
          text: ['El dolor primario empieza con el sangrado o poco antes, es más fuerte después de unas 24 horas y pasa en dos o tres días.'],
        },
        {
          title: 'Qué ayuda',
          text: [
            'El calor en el vientre reduce el dolor en varios estudios. El ejercicio regular, unas tres veces por semana, puede reducirlo mucho: así lo indica una revisión Cochrane con 854 mujeres, con evidencia de baja calidad.',
            'Los antiinflamatorios como el ibuprofeno actúan sobre las prostaglandinas y funcionan mejor si se toman al inicio del dolor. No son adecuados para todas: decide ella con el médico o el farmaceuta.',
            'Si no basta, el médico puede proponer otro analgésico o un anticonceptivo hormonal.',
          ],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: [
            'Si el dolor empeora, impide las actividades normales, aparece en las relaciones o al ir al baño, o si se suma sangrado entre un periodo y otro.',
            'El mismo día, si es muy fuerte y los analgésicos no hacen efecto.',
          ],
        },
      ],
    },
    endometriosi: {
      title: 'Endometriosis',
      lead: 'Un tejido parecido al revestimiento del útero crece en otras partes del cuerpo. Afecta a cerca de una de cada diez mujeres.',
      sections: [
        {
          title: 'Qué se siente',
          text: [
            'Dolor menstrual muy fuerte, sangrado abundante, dolor durante o después de las relaciones, dolor al ir al baño en los días del periodo. Muchas mujeres se sienten agotadas.',
            'Algunas tienen síntomas leves o ninguno.',
          ],
        },
        {
          title: 'Por qué tarda el diagnóstico',
          text: ['Según la Organización Mundial de la Salud pasan en promedio de 4 a 12 años. A menudo el dolor se considera normal, tanto por quien lo siente como por quien lo escucha.'],
        },
        {
          title: 'Los tratamientos',
          text: [
            'No existe una cura definitiva. Los analgésicos, las terapias hormonales y la cirugía pueden reducir los síntomas.',
            'La endometriosis puede dificultar un embarazo. Muchas mujeres que la tienen quedan embarazadas de todos modos.',
          ],
        },
        {
          title: 'Qué puedes hacer tú',
          text: [
            'Créele cuando describe el dolor. Ofrécete a acompañarla a las citas y pregúntale si quiere que tomes notas.',
            'Ayúdale, si a ella le parece bien, a llevar un diario de síntomas: al médico le sirve. El historial de Lunaria puede ser un punto de partida.',
            'Si las relaciones le duelen, paren y hablen del tema. La intimidad tiene muchas formas.',
            'La enfermedad también te afecta a ti. Habla de eso con ella y con alguien de confianza.',
          ],
        },
      ],
    },
    adenomiosi: {
      title: 'Adenomiosis',
      lead: 'El revestimiento del útero crece dentro de su pared muscular. Es más frecuente después de los 35 años.',
      sections: [
        {
          title: 'Qué se siente',
          text: ['Menstruaciones dolorosas y abundantes, dolor en el bajo vientre también en otros días, dolor en las relaciones. Algunas mujeres no tienen síntomas.'],
        },
        {
          title: 'Diferencia con la endometriosis',
          text: ['En la endometriosis el tejido crece fuera del útero, en la adenomiosis se queda en su pared.'],
        },
        {
          title: 'Los tratamientos',
          text: [
            'Los antiinflamatorios, el dispositivo intrauterino hormonal y otras hormonas reducen el dolor y el sangrado. La extirpación del útero resuelve la enfermedad y se considera solo si los demás tratamientos no bastan.',
            'La adenomiosis puede dificultar el inicio o el desarrollo de un embarazo.',
          ],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: ['Si el sangrado es tan abundante o doloroso que condiciona sus días, o si el dolor vuelve fuera del periodo.'],
        },
      ],
    },
    fibromi: {
      title: 'Miomas',
      lead: 'Son crecimientos benignos en la pared del útero o alrededor de ella. Muchas mujeres los tienen sin saberlo.',
      sections: [
        {
          title: 'Qué se siente',
          text: ['A menudo nada. Cuando dan síntomas, los más comunes son sangrado abundante, dolor en el vientre o la espalda, ganas frecuentes de orinar, estreñimiento y molestias en las relaciones.'],
        },
        {
          title: 'Quién los tiene más a menudo',
          text: ['Son más frecuentes en mujeres de origen africano y asiático y en quienes tienen una madre o una hermana que los ha tenido.'],
        },
        {
          title: 'Los tratamientos',
          text: ['Sin síntomas suele bastar con controlarlos. En los demás casos hay medicamentos que reducen el sangrado o el tamaño, e intervenciones distintas según la posición y el deseo de un embarazo.'],
        },
        {
          title: 'Miomas y embarazo',
          text: ['En la mayoría de los casos no lo impiden.'],
        },
      ],
    },
    'ovaio-policistico': {
      title: 'Síndrome de ovario poliquístico',
      lead: 'Es un trastorno hormonal común: afecta del 10 al 13% de las mujeres en edad fértil, y muchas no lo saben.',
      sections: [
        {
          title: 'Cómo se reconoce',
          text: [
            'Las señales principales son tres: ciclos irregulares o ausentes, niveles altos de hormonas andrógenas y un aspecto particular de los ovarios en la ecografía. Para el diagnóstico bastan dos.',
            'Los andrógenos pueden causar acné y vello en la cara o el cuerpo. El nombre confunde, porque puede no haber quistes. Algunas fuentes inglesas usan hoy un nombre nuevo, PMOS.',
          ],
        },
        {
          title: 'Qué implica',
          text: [
            'La ovulación puede ser poco frecuente, y esto hace que las previsiones de Lunaria sean poco confiables. Un embarazo puede tardar más y los tratamientos suelen ayudar.',
            'A largo plazo aumentan los riesgos de diabetes, problemas cardiovasculares y cáncer de útero, así que los controles son necesarios.',
          ],
        },
        {
          title: 'Los tratamientos',
          text: ['No existe una cura definitiva. El movimiento, la alimentación, la píldora, la metformina y otros medicamentos se escogen según los síntomas y los planes de ella.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Evita los comentarios sobre el peso, la piel y el vello. Si ella cambia de hábitos, cámbialos con ella.'],
        },
      ],
    },
    'sindrome-premestruale': {
      title: 'Síndrome premenstrual',
      lead: 'Es un conjunto de molestias físicas y emocionales que vuelve en los días antes del sangrado.',
      sections: [
        {
          title: 'Los tiempos',
          text: ['Los síntomas aparecen en los días antes del periodo, varios meses seguidos, y terminan en unos cuatro días desde el inicio del sangrado. Si duran todo el mes la causa puede ser otra.'],
        },
        {
          title: 'Qué puede sentir',
          text: [
            'Irritabilidad, ansiedad, tristeza, cansancio, mal sueño, hinchazón, senos adoloridos, dolor de cabeza, granitos, cambios en el apetito. Cada mujer tiene los suyos, y pueden cambiar de un mes a otro.',
            'Más de nueve de cada diez mujeres notan al menos un síntoma. Para la mayoría es manejable.',
          ],
        },
        {
          title: 'Qué ayuda',
          text: [
            'Ejercicio regular, unas 8 horas de sueño, comidas pequeñas y frecuentes, menos alcohol, cafeína y sal. Un analgésico para los dolores, si lo puede tomar.',
            'Un diario de al menos dos ciclos le ayuda al médico a reconocer el síndrome.',
            'Si no basta, el médico puede proponer terapia cognitivo-conductual, píldora combinada o algunos antidepresivos.',
          ],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Aligera esos días: una cena lista, un compromiso aplazado, menos ruido. Cuando haya pasado el periodo, pregúntale qué le sirvió.'],
        },
      ],
    },
    'disturbo-disforico': {
      title: 'Trastorno disfórico premenstrual',
      lead: 'Es una forma mucho más grave del síndrome premenstrual, reconocida por la medicina.',
      sections: [
        {
          title: 'La diferencia',
          text: [
            'Los síntomas empiezan una o dos semanas antes del sangrado y mejoran a los pocos días de su inicio. Afectan el trabajo, el estudio y las relaciones.',
            'Predominan los emocionales: tristeza profunda, ansiedad, rabia, sensación de no dar abasto. Afecta hasta al 5% de las mujeres en edad fértil.',
          ],
        },
        {
          title: 'De qué depende',
          text: ['La causa precisa no se conoce. La hipótesis más aceptada es una sensibilidad particular a los cambios hormonales normales del ciclo. El carácter no tiene que ver.'],
        },
        {
          title: 'Los tratamientos',
          text: ['Terapia psicológica, antidepresivos tomados todos los días o solo en una parte del ciclo, algunas píldoras anticonceptivas. Muchas mujeres mejoran con el tratamiento adecuado.'],
        },
        {
          title: 'Si habla de hacerse daño',
          text: ['El trastorno puede traer pensamientos de suicidio. Tómalos en serio, quédate con ella y pide ayuda de inmediato. Llama al número de emergencias de tu país.'],
        },
      ],
    },
    parlarne: {
      title: 'Cómo hablar del tema',
      lead: 'Una conversación en un día tranquilo aporta más que muchas atenciones en el día equivocado.',
      sections: [
        {
          title: 'Cuándo',
          text: ['Escoge un momento sereno, lejos de los días difíciles y de una discusión. Dile por qué quieres entender y pregúntale si quiere hablar de eso.'],
        },
        {
          title: 'Qué preguntar',
          text: [
            '«¿Cómo notas que está por llegar?» «¿Qué es lo que más te pesa en esos días?» «¿Prefieres que te pregunte cómo estás o que espere?»',
            'Su ficha en Lunaria reúne estas preguntas. La pueden llenar juntos.',
          ],
        },
        {
          title: 'Cómo escuchar',
          text: [
            'Déjala terminar. Evita proponer un remedio enseguida: pregunta primero si busca una solución o solo que la escuchen.',
            'Di también tú qué sientes y qué necesitas. Ninguno de los dos tiene que adivinar.',
          ],
        },
        {
          title: 'Qué dicen los estudios',
          text: ['En una investigación con 83 mujeres con molestias premenstruales serias, el 84% de las que habían hecho la terapia en pareja reportaba que su pareja entendía mejor. Entre las que la habían hecho solas era el 39%.'],
        },
        {
          title: 'Si prefiere no hacerlo',
          text: ['Respeta su decisión. Puedes leer, encargarte de las cosas de la casa y estar disponible cuando ella quiera.'],
        },
      ],
    },
    'finestra-fertile': {
      title: 'La ventana fértil',
      lead: 'Son los días en que una relación puede llevar a un embarazo: los anteriores a la ovulación y el de la ovulación.',
      sections: [
        {
          title: 'Cómo se calcula',
          text: [
            'El óvulo se puede fecundar durante 12 a 24 horas. Los espermatozoides suelen resistir de 3 a 5 días, a veces hasta 7. Por eso la ventana se abre antes de la ovulación.',
            'Las probabilidades son más altas en los tres días anteriores a la ovulación y en el mismo día.',
          ],
        },
        {
          title: 'Cuándo llega la ovulación',
          text: [
            'En un estudio con más de 612.000 ciclos, la ovulación llegaba en promedio hacia el día 17 y solo el 13% de los ciclos duraba 28 días.',
            'Por eso contar 14 días desde el inicio del sangrado suele llevar a un error.',
          ],
        },
        {
          title: 'Las señales',
          text: ['Antes de la ovulación el flujo se vuelve más abundante, claro y elástico. Algunas sienten una punzada en un lado. Ninguna de estas señales indica el día exacto.'],
        },
        {
          title: 'Si están buscando un hijo',
          text: ['Tener relaciones cada dos o tres días durante todo el mes da buenas probabilidades sin necesidad de cálculos. La mayoría de las parejas lo logra en menos de un año. Pasado ese tiempo conviene una consulta para los dos.'],
        },
      ],
    },
    gravidanza: {
      title: 'Riesgo de embarazo y pruebas',
      lead: 'Si el periodo se retrasa y hubo una relación, una prueba aclara la duda.',
      sections: [
        {
          title: 'Cuándo hacer la prueba',
          text: [
            'Desde el primer día de retraso. Si no sabe cuándo esperar el periodo, al menos 21 días después de la última relación sin protección.',
            'Un resultado positivo es casi siempre correcto. Uno negativo es menos seguro si la prueba se hizo pronto: se repite a los pocos días.',
          ],
        },
        {
          title: 'Cuándo hay riesgo',
          text: ['Después de una relación sin anticoncepción, con un condón roto o con píldoras olvidadas. Aplica en cualquier momento del ciclo.'],
        },
        {
          title: 'Un retraso sin embarazo',
          text: ['El estrés, las enfermedades, los viajes, los cambios de peso y mucho deporte pueden mover el ciclo. Después de tres menstruaciones que no llegan hace falta un médico, incluso con una prueba negativa.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Evita las presiones y las bromas. Ofrécete a comprar la prueba y a estar presente cuando la haga, si ella quiere. Sea cual sea el resultado, la primera pregunta es sobre ella.'],
        },
        {
          title: 'Cuándo hace falta ayuda inmediata',
          text: ['Dolor fuerte en el abdomen, sobre todo de un lado, con sangrado, desmayo o dolor en el hombro. Llamen a los servicios de emergencia.'],
        },
      ],
    },
    metodi: {
      title: 'Los métodos anticonceptivos',
      lead: 'Entre el uso perfecto y el uso real hay diferencia. Los métodos que no exigen acordarse son los más confiables.',
      sections: [
        {
          title: 'Qué significan los números',
          text: ['Una eficacia del 91% significa que en un año quedan embarazadas cerca de 9 de cada 100 mujeres que usan el método. Los porcentajes más bajos describen el uso real, con olvidos y errores.'],
        },
        {
          title: 'Se ponen y duran años',
          text: ['El implante subdérmico, el dispositivo intrauterino hormonal y la T de cobre superan el 99% también en el uso real. Duran de 3 a 10 años según el tipo y se pueden retirar antes.'],
        },
        {
          title: 'Piden atención',
          text: ['La inyección llega al 94% en el uso real. La píldora, la minipíldora, el parche y el anillo llegan al 91%. Usados a la perfección todos superan el 99%.'],
        },
        {
          title: 'Se usan en el momento',
          text: ['El condón masculino protege en un 82% en el uso real y en un 98% en el uso correcto. El femenino, en un 79% y un 95%.'],
        },
        {
          title: 'Métodos naturales y coito interrumpido',
          text: ['Los métodos basados en la observación de la fertilidad se quedan en cerca del 76% en el uso real. Las estimaciones de Lunaria no son un anticonceptivo. El coito interrumpido no se considera un método confiable.'],
        },
        {
          title: 'Las infecciones',
          text: ['Solo el condón protege también de las infecciones de transmisión sexual. Se puede usar junto con otro método.'],
        },
        {
          title: 'La elección',
          text: ['El método actúa casi siempre sobre el cuerpo de ella, así que decide ella. Tú puedes informarte, acompañarla y compartir los gastos.'],
        },
      ],
    },
    effetti: {
      title: 'Cómo cambian el ciclo los anticonceptivos',
      lead: 'Muchos métodos modifican el sangrado. Saber qué esperar evita preocupaciones.',
      sections: [
        {
          title: 'Píldora, parche y anillo',
          text: ['El sangrado se vuelve regular, por lo general más ligero y menos doloroso. En los primeros meses puede aparecer un manchado leve en otros días.'],
        },
        {
          title: 'Minipíldora',
          text: ['El sangrado puede volverse más ligero, más frecuente, irregular o desaparecer. Al inicio pueden aparecer granitos y sensibilidad en los senos, que suelen pasar en unos meses.'],
        },
        {
          title: 'Dispositivo intrauterino hormonal',
          text: ['El sangrado se vuelve más ligero, breve y menos doloroso, y en algunas mujeres desaparece. Por eso se usa también como tratamiento de las menstruaciones abundantes.'],
        },
        {
          title: 'Implante e inyección',
          text: [
            'Con el implante el sangrado es impredecible. Cerca de una de cada cinco mujeres deja de tener menstruaciones y una de cada cuatro tiene sangrados frecuentes o prolongados.',
            'Con la inyección el sangrado se aligera o desaparece. Al suspenderla la fertilidad puede tardar hasta un año en volver.',
          ],
        },
        {
          title: 'T de cobre',
          text: ['No contiene hormonas y el ciclo natural continúa. El sangrado puede ser más abundante y doloroso, sobre todo en los primeros meses.'],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: ['Si el sangrado le molesta, dura mucho o aparece después de las relaciones. A menudo se puede cambiar de método.'],
        },
      ],
    },
    emergenza: {
      title: 'Anticoncepción de emergencia',
      lead: 'Sirve después de una relación sin protección o de un error. Cuanto antes se usa, mejor funciona.',
      sections: [
        {
          title: 'Las tres opciones',
          text: [
            'La píldora de levonorgestrel se toma en las primeras 72 horas, la de acetato de ulipristal en las primeras 120.',
            'La T de cobre, colocada por un médico en los primeros 5 días, es el método más eficaz.',
          ],
        },
        {
          title: 'Dónde se consigue',
          text: ['Las reglas cambian de un país a otro. El farmaceuta puede decir qué píldora es adecuada y si hace falta una fórmula médica.'],
        },
        {
          title: 'Después',
          text: ['El periodo puede llegar unos días antes o después. Si vomita poco después de tomarla, debe preguntarle al farmaceuta. Si el periodo se retrasa, hace falta una prueba.'],
        },
        {
          title: 'Píldoras olvidadas',
          text: ['Qué hacer depende del tipo de píldora, de cuántas olvidó y de la semana. Las instrucciones del empaque o el farmaceuta dan la respuesta correcta para la suya.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['El tiempo cuenta: acompáñala a la farmacia, comparte el gasto y quédate cerca en las horas siguientes.'],
        },
      ],
    },
    desiderio: {
      title: 'El deseo durante el ciclo',
      lead: 'En promedio el deseo sube hacia la ovulación y baja en la segunda mitad del ciclo. Cada mujer es distinta.',
      sections: [
        {
          title: 'Qué dicen los estudios',
          text: [
            'Las investigaciones que midieron las hormonas día a día encuentran una relación positiva con los estrógenos y una negativa con la progesterona. No todos los resultados coinciden.',
            'Son efectos pequeños y corresponden a promedios. No dicen qué quiere ella esta noche.',
          ],
        },
        {
          title: 'Qué más influye',
          text: ['El cansancio, el estrés, el dolor, la calidad de la relación y la confianza tienen su peso en cualquier fase.'],
        },
        {
          title: 'En los días de menos deseo',
          text: ['Un abrazo puede quedarse en un abrazo. Si ella sabe que la ternura no lleva por fuerza a algo más, la buscará con más libertad.'],
        },
        {
          title: 'Con los anticonceptivos hormonales',
          text: ['El deseo puede aumentar, disminuir o quedarse igual. Si cambia después de empezar un método y a ella le molesta, puede hablarlo con el médico.'],
        },
        {
          title: 'La regla que aplica siempre',
          text: ['El termómetro de Lunaria sugiere un tono. El consentimiento se le pide a ella, en cualquier fase.'],
        },
      ],
    },
    'durante-la-mestruazione': {
      title: 'La intimidad durante la menstruación',
      lead: 'Desde el punto de vista de la salud es posible. Lo importante es que los dos estén cómodos.',
      sections: [
        {
          title: 'Si ella quiere',
          text: ['Algunas mujeres la desean en esos días, otras prefieren evitarla. Pregúntalo una vez, con sencillez, y acepta la respuesta sin insistir.'],
        },
        {
          title: 'La protección hace falta',
          text: [
            'Un embarazo es posible también en estos días.',
            'Algunas infecciones de transmisión sexual se transmiten con más facilidad durante el sangrado. El condón protege de las dos cosas.',
          ],
        },
        {
          title: 'Consejos prácticos',
          text: [
            'Una toalla de baño oscura y la ducha cerca resuelven casi todo.',
            'El tampón se debe sacar antes: puede irse al fondo y ser difícil de recuperar.',
            'Si ella tiene dolor, escojan la cercanía y dejen lo demás para otro día.',
          ],
        },
      ],
    },
    'rapporti-dolorosi': {
      title: 'Cuando las relaciones duelen',
      lead: 'El dolor en las relaciones es un síntoma. Tiene causas precisas y en la mayoría de los casos se trata.',
      sections: [
        {
          title: 'Las causas más comunes',
          text: [
            'Resequedad, por poca excitación, lactancia, menopausia o algunos anticonceptivos. Infecciones, como la candidiasis. Irritación por jabones o condones.',
            'Un dolor más profundo puede venir de endometriosis, adenomiosis o miomas.',
            'En el vaginismo los músculos se cierran solos cuando algo se acerca. Ella no lo puede controlar y no significa que no te desee.',
          ],
        },
        {
          title: 'Qué ayuda',
          text: [
            'Más tiempo, más atención a los preliminares y un lubricante a base de agua. Los que son a base de aceite pueden dañar los condones de látex.',
            'Para el vaginismo hay terapias eficaces, con ejercicios de relajación y el apoyo de un especialista. La pareja puede participar, si ella quiere.',
          ],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Detente apenas sienta dolor, sin mostrar decepción. Seguir y aguantar empeora el problema. Propón otras formas de estar cerca.'],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: ['Si el dolor se repite, si aparece un flujo inusual o sangre después de la relación, si la resequedad dura desde hace semanas.'],
        },
      ],
    },
    infezioni: {
      title: 'Infecciones comunes',
      lead: 'La candidiasis, la vaginosis y la cistitis son frecuentes y se tratan. Ninguna de las tres indica falta de higiene o infidelidad.',
      sections: [
        {
          title: 'Candidiasis',
          text: ['La causa un hongo. Da picazón, ardor y un flujo blanco y espeso, sin olor fuerte. Con el tratamiento pasa en una o dos semanas. La pareja se trata solo si tiene síntomas.'],
        },
        {
          title: 'Vaginosis bacteriana',
          text: ['Nace de un desequilibrio de las bacterias normales. El flujo es gris y acuoso, con olor a pescado. La mitad de las mujeres no nota síntomas. Hacen falta antibióticos recetados por el médico.'],
        },
        {
          title: 'Cistitis',
          text: [
            'Es una infección de la vejiga: ardor al orinar y ganas de ir al baño con frecuencia. Orinar poco después de las relaciones ayuda a prevenirla.',
            'La fiebre, el dolor de espalda, la sangre en la orina o un embarazo requieren un médico el mismo día.',
          ],
        },
        {
          title: 'Infecciones de transmisión sexual',
          text: ['Muchas no dan síntomas. Hacerse un control los dos, antes de dejar de usar condón, es una forma de respeto.'],
        },
        {
          title: 'Qué evitar',
          text: ['Las duchas vaginales y los limpiadores perfumados alteran el equilibrio natural. Para la parte externa basta agua o un jabón neutro.'],
        },
      ],
    },
    perdite: {
      title: 'El flujo vaginal',
      lead: 'Es un líquido que mantiene la vagina limpia y protegida. Tenerlo es normal.',
      sections: [
        {
          title: 'Cómo cambia en el ciclo',
          text: [
            'Suele ser transparente o blanco, sin un olor desagradable. Cerca de la ovulación se vuelve más abundante, resbaloso y elástico.',
            'También aumenta en el embarazo, con la excitación y con algunos anticonceptivos.',
          ],
        },
        {
          title: 'Cuándo indica un problema',
          text: ['Un cambio de color, olor o consistencia, o bien picazón, ardor y dolor. Un flujo verde, amarillo o espumoso lo debe ver un médico, igual que uno con sangre fuera del periodo.'],
        },
        {
          title: 'La higiene',
          text: ['La vagina se limpia sola. Los lavados internos y los perfumes aumentan el riesgo de infecciones.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Sin muecas y sin bromas. Una mancha en los panties es parte de un cuerpo que funciona.'],
        },
      ],
    },
    scegliere: {
      title: 'Escoger el producto',
      lead: 'El mejor producto es aquel con el que ella se siente bien. Puede cambiar según el día y el sangrado.',
      sections: [
        {
          title: 'Toallas higiénicas',
          text: ['Fáciles de usar y adecuadas para la noche. En el agua no funcionan.'],
        },
        {
          title: 'Tampones',
          text: ['Cómodos para el deporte y la natación. Las tallas indican la absorción, de la más baja a la más alta. El límite es de 8 horas, también de noche.'],
        },
        {
          title: 'Copa menstrual',
          text: ['Cuesta más al inicio y dura años. Pide un poco de práctica y un baño donde enjuagarla. Quien tiene un dispositivo intrauterino debe preguntarle antes al médico, porque la copa lo puede mover.'],
        },
        {
          title: 'Ropa interior menstrual',
          text: ['Lavable y cómoda para los días ligeros, la noche o como protección adicional.'],
        },
        {
          title: 'Si vas tú a comprarlos',
          text: ['Pídele una foto del empaque. En caso de duda, lleva una talla mediana con alas y una para la noche.'],
        },
        {
          title: 'Si algo se mancha',
          text: ['Ayúdale sin darle importancia. Las sábanas se lavan.'],
        },
      ],
    },
    'shock-tossico': {
      title: 'El síndrome de shock tóxico',
      lead: 'Es raro y grave. Lo provocan toxinas de algunas bacterias, y los tampones que se dejan demasiado tiempo aumentan el riesgo.',
      sections: [
        {
          title: 'Las señales',
          text: ['Fiebre alta repentina, vómito o diarrea, mareo, desmayo, brote parecido a una quemadura de sol.'],
        },
        {
          title: 'Qué hacer',
          text: ['Sacar de inmediato el tampón o la copa e ir a urgencias. Hay que decir que lo estaba usando.'],
        },
        {
          title: 'Cómo reducir el riesgo',
          text: [
            'Lavarse las manos, escoger la absorción más baja que sirva, cambiar el tampón cada 4 a 8 horas y usar uno solo.',
            'Alternar con toallas en los días ligeros. La copa se vacía antes de 12 horas.',
          ],
        },
        {
          title: 'Si el tampón parece perdido',
          text: ['No puede ir lejos, porque el fondo de la vagina está cerrado por el cuello del útero. Si ella no logra sacarlo, un médico lo hace en pocos minutos.'],
        },
      ],
    },
    sonno: {
      title: 'Sueño',
      lead: 'En la semana antes del sangrado el sueño puede ser más ligero. Algunos hábitos ayudan todo el mes.',
      sections: [
        {
          title: 'Qué probar',
          text: ['Horarios regulares, un cuarto fresco y oscuro, nada de pantallas en la última hora. Café y alcohol lejos de la noche.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Si duermen juntos, sigue los horarios de ella en esos días. Lleva una cobija adicional y deja que ella escoja la temperatura.'],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: ['Si duerme mal desde hace meses o si el cansancio le hace difíciles los días.'],
        },
      ],
      evidence: [
        { claim: 'Los horarios regulares y los buenos hábitos mejoran el insomnio', level: 'buone', text: 'Son el primer paso que aconseja el servicio de salud inglés, en cualquier momento del mes.' },
        { claim: 'Antes del periodo se duerme peor', level: 'limitate', text: 'Muchas mujeres lo reportan en la semana antes del sangrado, sobre todo con el síndrome premenstrual.' },
        { claim: 'Dormir unas 8 horas alivia las molestias premenstruales', level: 'limitate', text: 'Es un consejo de los servicios de salud. Las fuentes consultadas no miden el efecto.' },
      ],
    },
    alimentazione: {
      title: 'Alimentación',
      lead: 'Ningún alimento cura el ciclo. Las comidas regulares y suficiente hierro son los puntos más útiles.',
      sections: [
        {
          title: 'Qué probar',
          text: [
            'Comidas pequeñas cada dos o tres horas en los días antes del sangrado. Menos sal, alcohol y cafeína si ella nota que le caen mal.',
            'Legumbres, carne, pescado y verduras de hoja para el hierro. La vitamina C ayuda a absorberlo, el té y el café durante la comida reducen la absorción.',
          ],
        },
        {
          title: 'Suplementos',
          text: ['El hierro en pastillas se toma solo después de un examen y por indicación del médico. Las vitaminas también pueden tener efectos no deseados o interactuar con los medicamentos.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Cocina, o pide algo que le guste. Deja por fuera las calorías, las dietas y los juicios.'],
        },
      ],
      evidence: [
        { claim: 'Un sangrado abundante puede causar falta de hierro', level: 'buone', text: 'Es una causa reconocida de anemia. Un examen de sangre la muestra.' },
        { claim: 'Antes del periodo se come más', level: 'limitate', text: 'En promedio unas 168 calorías al día, según una revisión de 15 grupos de datos. Los estudios miden de formas distintas.' },
        { claim: 'El calcio reduce las molestias premenstruales', level: 'limitate', text: 'Algunos estudios encuentran un beneficio. Antes de tomar un suplemento conviene preguntarle al médico.' },
        { claim: 'El magnesio, la vitamina B6 y los omega 3 funcionan', level: 'limitate', text: 'Los resultados son contradictorios.' },
        { claim: 'La vitamina E y el aceite de onagra calman el dolor en los senos', level: 'limitate', text: 'Según el servicio de salud inglés hay poca evidencia a favor.' },
      ],
    },
    movimento: {
      title: 'Movimiento',
      lead: 'Moverse durante el periodo no hace daño y puede aliviar el dolor. Ella decide cuánto.',
      sections: [
        {
          title: 'Qué probar',
          text: ['Una caminata, natación, bicicleta, yoga o estiramientos. En los días pesados bastan diez minutos, o nada.'],
        },
        {
          title: 'Qué puedes hacer tú',
          text: ['Propón una caminata juntos y acepta un no. Evita presentarla como un remedio: «Te haría bien» suena a reproche.'],
        },
        {
          title: 'Cuándo es demasiado',
          text: ['Los entrenamientos muy intensos, con poca comida, pueden hacer que el periodo no llegue. En ese caso hace falta un médico.'],
        },
      ],
      evidence: [
        { claim: 'El ejercicio regular reduce los cólicos', level: 'limitate', text: 'Una revisión Cochrane de 12 estudios encuentra un efecto grande con 45 a 60 minutos, tres veces por semana. La calidad de la evidencia es baja.' },
        { claim: 'El ejercicio ayuda al ánimo antes del periodo', level: 'limitate', text: 'Los servicios de salud lo aconsejan para el síndrome premenstrual. Las fuentes consultadas no miden el efecto.' },
        { claim: 'El deporte durante la menstruación hace daño', level: 'assenti', text: 'El servicio de salud inglés aconseja el movimiento suave justo en los días de cólicos.' },
      ],
    },
    'mito-o-fatto': {
      title: 'Mito o realidad',
      lead: 'Algunas creencias sobre el ciclo resisten desde hace generaciones. Esto es lo que dicen los estudios.',
      sections: [],
      myths: [
        { claim: 'Las mujeres que viven juntas sincronizan el ciclo', verdict: 'mito', text: 'Un estudio siguió a 186 estudiantes en residencias universitarias durante más de un año sin encontrar sincronía. Los ciclos de distinta duración a veces coinciden por casualidad.' },
        { claim: 'La ovulación ocurre el día catorce', verdict: 'mito', text: 'En más de 612.000 ciclos el promedio estaba hacia el día 17, con grandes diferencias entre una mujer y otra.' },
        { claim: 'Durante la menstruación no se puede quedar embarazada', verdict: 'mito', text: 'Es menos probable, y sigue siendo posible: los espermatozoides viven hasta 7 días.' },
        { claim: 'Un tampón se puede perder en el cuerpo', verdict: 'mito', text: 'El cuello del útero cierra el paso. Puede subir y volverse incómodo de sacar.' },
        { claim: 'Con el tampón no se puede orinar', verdict: 'mito', text: 'La orina sale por la uretra, una abertura distinta. Basta con mover el hilo.' },
        { claim: 'El tampón quita la virginidad', verdict: 'mito', text: 'El himen es una membrana elástica que por lo general ya tiene una abertura. La virginidad es una idea cultural y ningún examen la puede medir.' },
        { claim: 'Con la menstruación se pierde muchísima sangre', verdict: 'mito', text: 'De 20 a 90 mililitros en total, es decir, de una a cinco cucharadas.' },
        { claim: 'La luna regula el ciclo', verdict: 'mito', text: 'Los estudios con cientos de mujeres no encuentran una relación con las fases lunares. Alguna investigación pequeña señala coincidencias temporales en algunas.' },
        { claim: 'En esos días hay que guardar reposo', verdict: 'mito', text: 'El movimiento suave no hace daño y puede reducir los cólicos. Si prefiere el sofá, está bien el sofá.' },
        { claim: 'Un dolor muy fuerte es normal', verdict: 'mito', text: 'Los cólicos leves son comunes. Un dolor que paraliza el día amerita una consulta, también para descartar la endometriosis.' },
        { claim: 'La píldora causa esterilidad', verdict: 'mito', text: 'La Organización Mundial de la Salud lo descarta para todos los anticonceptivos modernos. Después de la inyección la fertilidad puede tardar hasta un año.' },
        { claim: 'Antes del periodo todas las mujeres están de mal humor', verdict: 'inParte', text: 'Muchas notan cambios. En una revisión de 47 estudios solo el 14,9% relacionaba el ánimo negativo únicamente con los días premenstruales.' },
        { claim: 'El estrés puede retrasar el periodo', verdict: 'fatto', text: 'Es una de las causas reconocidas de ciclos irregulares o ausentes, junto con los cambios de peso.' },
        { claim: 'La sangre menstrual puede ser marrón', verdict: 'fatto', text: 'Pasa cuando el sangrado es lento, por lo general al inicio y al final.' },
        { claim: 'El calor alivia los cólicos', verdict: 'fatto', text: 'Varias revisiones de estudios van en esta dirección. Una bolsa de agua caliente es una ayuda sencilla y de bajo riesgo.' },
        { claim: 'La copa se puede dejar hasta 12 horas', verdict: 'fatto', text: 'Es el límite indicado. Después se vacía y se enjuaga. Para el tampón el límite es de 8 horas.' },
      ],
    },
    glossario: {
      title: 'Glosario',
      lead: 'Las palabras más usadas en los artículos, en orden alfabético.',
      sections: [],
      terms: [
        { term: 'Amenorrea', text: 'Ausencia de menstruación.' },
        { term: 'Anemia', text: 'Pocos glóbulos rojos o poca hemoglobina en la sangre. Da cansancio y palidez, y puede deberse a un sangrado abundante.' },
        { term: 'Cuello uterino', text: 'También llamado cérvix, es la parte baja del útero que se abre en la vagina.' },
        { term: 'Cuerpo lúteo', text: 'Lo que queda del folículo después de la ovulación. Produce progesterona durante unas dos semanas.' },
        { term: 'Dismenorrea', text: 'El nombre médico del dolor menstrual.' },
        { term: 'Dispositivo intrauterino', text: 'Pequeño dispositivo que se coloca en el útero, de cobre o con una hormona, y que impide el embarazo durante años. El de cobre también se llama T de cobre.' },
        { term: 'Endometrio', text: 'El revestimiento interno del útero. Crece durante el ciclo y sale con la menstruación.' },
        { term: 'Estrógenos', text: 'Hormonas que hacen crecer el endometrio. Llegan al máximo poco antes de la ovulación.' },
        { term: 'Fase folicular', text: 'La primera parte del ciclo, del sangrado a la ovulación. Su duración es variable.' },
        { term: 'Fase lútea', text: 'La segunda parte del ciclo, de la ovulación al siguiente sangrado. Dura en promedio 12 días.' },
        { term: 'Folículo', text: 'La pequeña bolsa del ovario en la que madura un óvulo.' },
        { term: 'FSH', text: 'Hormona que estimula el crecimiento de los folículos.' },
        { term: 'LH', text: 'Hormona que sube de golpe y desencadena la ovulación en uno o dos días. Es la que buscan las pruebas de ovulación.' },
        { term: 'Manchado', text: 'Pequeñas pérdidas de sangre fuera de la menstruación, también llamadas spotting. Si se repiten, hay que contárselo al médico.' },
        { term: 'Menarquia', text: 'La primera menstruación.' },
        { term: 'Menopausia', text: 'Se considera que llegó después de 12 meses sin menstruación.' },
        { term: 'Menorragia', text: 'Sangrado muy abundante o prolongado.' },
        { term: 'Ovulación', text: 'El momento en que el ovario libera un óvulo.' },
        { term: 'Perimenopausia', text: 'Los años antes de la menopausia, con ciclos a menudo irregulares.' },
        { term: 'Progesterona', text: 'Hormona de la segunda mitad del ciclo. Prepara el útero para un embarazo y baja antes del sangrado.' },
        { term: 'Prostaglandinas', text: 'Sustancias que hacen contraer el útero. En cantidades altas vuelven los cólicos más dolorosos.' },
        { term: 'Sangrado por privación', text: 'La sangre que llega en la pausa de la píldora, por la baja de las hormonas.' },
        { term: 'Vulva', text: 'La parte externa de los genitales. La vagina es el canal interno.' },
      ],
    },
  },
};
