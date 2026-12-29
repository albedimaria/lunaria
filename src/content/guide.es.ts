import { SOURCES, type Guide } from './guide.it';

export const guideEs: Guide = {
  title: 'Las fases del ciclo',
  note: 'Qué son y qué cambia en su cuerpo y en su ánimo.',
  intro: [
    'El ciclo menstrual prepara el cuerpo para un posible embarazo. Se cuenta desde el primer día de sangrado hasta el día anterior al siguiente. La duración típica es de 28 días, y entre 24 y 38 se considera normal.',
    'La ovulación lo divide en dos mitades. En la primera, la fase folicular, madura un óvulo. En la segunda, la fase lútea, el útero se prepara para recibirlo.',
    'Lunaria distingue cinco momentos, porque los primeros y los últimos días son los que ella más siente. Para la medicina, la menstruación pertenece a la fase folicular y los días premenstruales pertenecen a la fase lútea.',
  ],
  phasesTitle: 'Las cinco fases',
  days: (from, to, length) => (from === to ? `Día ${from} en un ciclo de ${length}` : `Días ${from}-${to} en un ciclo de ${length}`),
  estimate: 'Estimación basada en la duración promedio de sus ciclos.',
  readAll: (name) => `${name}: la guía completa`,
  allPhases: 'Todas las fases',
  previous: 'Fase anterior',
  next: 'Fase siguiente',
  general: [
    {
      title: 'Las hormonas del ciclo',
      text: [
        'FSH: la produce la hipófisis, una glándula en la base del cerebro. Hace crecer los folículos, las pequeñas bolsas del ovario que contienen los óvulos.',
        'LH: también viene de la hipófisis. Su pico hace salir el óvulo del ovario.',
        'Estrógenos: los producen sobre todo los folículos. Reconstruyen el revestimiento del útero y llegan al máximo poco antes de la ovulación.',
        'Progesterona: llega después de la ovulación. Deja el revestimiento del útero listo para un embarazo y sube un poco la temperatura del cuerpo.',
      ],
    },
    {
      title: 'Por qué cambian los días',
      text: [
        'La duración del ciclo depende sobre todo de la primera mitad. En un estudio con más de 600.000 ciclos, la fase folicular duró en promedio 17 días, con valores de 10 a 30. La fase lútea duró en promedio 12 días, con valores de 7 a 17.',
        'Por eso un retraso se debe a menudo a una ovulación más tardía. Las fechas de la app son una estimación.',
      ],
    },
    {
      title: 'Con un anticonceptivo hormonal',
      text: [
        'La píldora, el anillo y el parche suelen impedir la ovulación. Las hormonas se mantienen más estables y el sangrado de la pausa es una reacción a la suspensión del medicamento. Las fases descritas aquí no aplican.',
      ],
    },
    {
      title: 'Cuándo consultar a un médico',
      text: [
        'Ciclos de menos de 24 días o de más de 38, o irregulares después de una etapa de regularidad.',
        'Tres meses sin menstruación, o un retraso con un posible embarazo.',
        'Sangrado que dura más de 8 días, que obliga a cambiarse cada una o dos horas, o con coágulos de más de 2,5 cm.',
        'Sangrado entre un periodo y otro o después de una relación.',
        'Dolor que impide las actividades normales o que los analgésicos de venta libre no calman. Si es fuerte y repentino, necesita un médico el mismo día.',
      ],
    },
  ],
  sourcesTitle: 'Fuentes',
  sources: SOURCES,
  disclaimer: 'Estas guías dan información general y no reemplazan la opinión de un médico. Las fechas estimadas no sirven para evitar un embarazo.',
  phases: {
    mestruale: {
      name: 'Fase menstrual',
      short: 'Menstrual',
      lead: 'Es la menstruación. El útero elimina el revestimiento que había preparado en el ciclo anterior.',
      sections: [
        {
          title: 'Qué es',
          text: [
            'El primer día de sangrado es el día 1 del ciclo. El sangrado suele durar de 4 a 8 días y es más abundante hacia el segundo.',
            'La pérdida promedio es de unos 30 ml de sangre, el equivalente a dos cucharadas. Junto con la sangre sale tejido del revestimiento, llamado endometrio.',
          ],
        },
        {
          title: 'Las hormonas',
          text: [
            'En el ciclo anterior no empezó un embarazo, así que los estrógenos y la progesterona bajaron. Sin su apoyo, el endometrio se desprende.',
            'Al mismo tiempo la FSH sube un poco e inicia el crecimiento de nuevos folículos. Mientras un ciclo se cierra, el siguiente ya empezó.',
          ],
        },
        {
          title: 'En el cuerpo',
          text: [
            'El útero es un músculo y se contrae para expulsar el revestimiento. De ahí vienen los cólicos en el bajo vientre, que pueden llegar a la espalda y a los muslos.',
            'El dolor suele empezar con el sangrado, o poco antes, y dura hasta tres días. Pueden sumarse dolor de cabeza, cansancio y malestar intestinal.',
          ],
        },
        {
          title: 'Ánimo y energía',
          text: [
            'Las molestias premenstruales suelen aliviarse a los pocos días de empezar el sangrado, así que el ánimo puede mejorar ya durante la menstruación.',
            'El dolor y el sueño interrumpido gastan energía. Las mujeres con cólicos fuertes a menudo duermen peor en estos días.',
          ],
        },
        {
          title: 'Qué alivia el dolor',
          text: [
            'El calor en el vientre, con una bolsa de agua caliente envuelta en un paño o un baño caliente.',
            'El movimiento suave, como caminar, nadar o hacer yoga.',
            'Los analgésicos de venta libre, por ejemplo el ibuprofeno, si ella los puede tomar.',
          ],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: [
            'Si el dolor le impide trabajar o estudiar, si empeora mes a mes o si el sangrado es muy abundante. Un dolor incapacitante puede tener una causa que necesita tratamiento, como la endometriosis.',
          ],
        },
      ],
    },
    follicolare: {
      name: 'Fase folicular',
      short: 'Folicular',
      lead: 'Va del final del sangrado a la ovulación. En el ovario madura un óvulo y el útero reconstruye su revestimiento.',
      sections: [
        {
          title: 'Qué es',
          text: [
            'Toma su nombre de los folículos, las pequeñas bolsas del ovario que contienen los óvulos. En cada ciclo empiezan a crecer entre 3 y 30. Por lo general uno solo, el folículo dominante, llega a madurar y los demás se reabsorben.',
            'En medicina empieza el primer día de la menstruación. Lunaria la inicia al terminar el sangrado, cuando cambia la forma en que ella se siente.',
            'Es la fase más variable: puede durar pocos días o varias semanas, y define la duración de todo el ciclo.',
          ],
        },
        {
          title: 'Las hormonas',
          text: [
            'Los folículos en crecimiento producen cada vez más estrógenos. La FSH baja y los demás folículos se detienen.',
            'La progesterona se mantiene baja durante toda la fase. Cuando los estrógenos llevan suficiente tiempo altos, la hipófisis responde con el pico de LH que lleva a la ovulación.',
          ],
        },
        {
          title: 'En el cuerpo',
          text: [
            'Los estrógenos reconstruyen el endometrio, que vuelve a engrosarse. Los cólicos y la hinchazón de la menstruación pasan.',
            'El moco del cuello del útero aumenta y hacia el final de la fase se vuelve más transparente y elástico.',
          ],
        },
        {
          title: 'Ánimo y energía',
          text: [
            'Cuando pasan el dolor y las molestias premenstruales, muchas mujeres dicen tener más energía y un ánimo más estable. Las diferencias entre una persona y otra son amplias.',
            'Es un buen momento para los planes exigentes y para las conversaciones aplazadas.',
          ],
        },
        {
          title: 'Deseo',
          text: ['La progesterona baja se asocia con un deseo más alto. En muchas mujeres el deseo crece hacia el final de esta fase.'],
        },
      ],
    },
    ovulazione: {
      name: 'Ovulación',
      short: 'Ovulación',
      lead: 'El ovario libera el óvulo maduro. Es un momento breve, y a su alrededor caen los días fértiles.',
      sections: [
        {
          title: 'Qué es',
          text: [
            'El folículo dominante se rompe y libera el óvulo, que entra en la trompa. El óvulo se puede fecundar durante 12 a 24 horas.',
            'Suele ocurrir unas dos semanas antes de la siguiente menstruación. Lunaria marca dos días antes y dos después de la fecha estimada, porque el día exacto cambia de un ciclo a otro.',
          ],
        },
        {
          title: 'Las hormonas',
          text: [
            'Los estrógenos llegan al máximo del ciclo y provocan un aumento rápido de la LH. El óvulo sale alrededor de un día después de que empieza ese aumento.',
            'Enseguida los estrógenos bajan y la progesterona empieza a subir. Las pruebas de ovulación que se venden en farmacias miden la LH.',
          ],
        },
        {
          title: 'En el cuerpo',
          text: [
            'El moco cervical es abundante, transparente y elástico, parecido a la clara de huevo.',
            'Algunas mujeres sienten un dolor sordo o una punzada en un lado del bajo vientre. Dura desde unos minutos hasta uno o dos días y puede cambiar de lado de un mes a otro.',
            'Después de la ovulación, la temperatura en reposo sube cerca de medio grado y sigue más alta hasta el siguiente sangrado.',
          ],
        },
        {
          title: 'Fertilidad',
          text: [
            'Los espermatozoides sobreviven de 3 a 5 días en el cuerpo femenino. Los días fértiles son entonces unos seis: los cinco anteriores a la ovulación y el mismo día.',
            'La fecha puede moverse incluso en mujeres con ciclos regulares. Las estimaciones de la app no bastan para evitar un embarazo.',
          ],
        },
        {
          title: 'Ánimo y deseo',
          text: [
            'En varios estudios el deseo es más alto a mitad del ciclo y baja cuando sube la progesterona. Es una tendencia promedio: el cansancio, el estrés y cómo están ustedes dos cuentan al menos tanto como las hormonas.',
            'Muchas mujeres dicen sentir en estos días más energía y más seguridad en sí mismas.',
          ],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: ['Si el dolor a mitad del ciclo es fuerte, vuelve a menudo o no pasa con un analgésico, o si aparece sangrado.'],
        },
      ],
    },
    luteale: {
      name: 'Fase lútea',
      short: 'Lútea',
      lead: 'Es la segunda mitad del ciclo, desde la ovulación hasta la siguiente menstruación. El cuerpo se prepara para un posible embarazo.',
      sections: [
        {
          title: 'Qué es',
          text: [
            'Después de liberar el óvulo, el folículo se transforma en el cuerpo lúteo, una glándula temporal de color amarillo. El nombre de la fase viene del latín luteus, amarillo.',
            'Dura en promedio de 12 a 14 días y es la parte más regular del ciclo. Lunaria llama lúteos a los primeros días y trata aparte los últimos seis, los premenstruales.',
          ],
        },
        {
          title: 'Las hormonas',
          text: [
            'El cuerpo lúteo produce cada vez más progesterona, con el máximo entre 6 y 8 días después de la ovulación. Los estrógenos también siguen altos durante buena parte de la fase.',
            'Si el óvulo fue fecundado y se implanta, el embrión produce hCG, la hormona que detectan las pruebas de embarazo, que mantiene activo el cuerpo lúteo. De lo contrario, el cuerpo lúteo se apaga a las dos semanas, las hormonas bajan y llega la menstruación.',
          ],
        },
        {
          title: 'En el cuerpo',
          text: [
            'La progesterona deja el endometrio grueso y rico en nutrientes. El moco cervical se vuelve denso y dificulta el paso de los espermatozoides.',
            'La temperatura en reposo sigue cerca de medio grado más alta. Los estrógenos y la progesterona dilatan los conductos de los senos, que pueden hincharse y doler.',
            'El apetito puede aumentar. Una revisión de estudios calcula en promedio unas 170 calorías más al día, con resultados distintos según la investigación.',
          ],
        },
        {
          title: 'Ánimo y energía',
          text: [
            'Los primeros días suelen ser tranquilos. Con el paso de la semana, algunas mujeres se sienten más cansadas o necesitan más calma.',
            'Las molestias premenstruales pueden empezar una o dos semanas antes del sangrado.',
          ],
        },
        {
          title: 'Deseo',
          text: [
            'El deseo tiende a bajar mientras sube la progesterona. En un estudio con 375 mujeres, la progesterona fue la hormona asociada con esta baja. La cercanía y las atenciones siguen siendo bienvenidas.',
          ],
        },
      ],
    },
    premestruale: {
      name: 'Fase premenstrual',
      short: 'Premenstrual',
      lead: 'Son los últimos días de la fase lútea. Las hormonas bajan y pueden aparecer las molestias que llegan antes del periodo.',
      sections: [
        {
          title: 'Qué es',
          text: [
            'Lunaria llama así a los últimos seis días antes de la menstruación prevista. Si el periodo se retrasa, la fase sigue hasta el primer día de sangrado.',
            'Más de nueve de cada diez mujeres notan al menos una señal en estos días. En la mayoría es leve.',
          ],
        },
        {
          title: 'Las hormonas',
          text: [
            'El cuerpo lúteo deja de funcionar, y la progesterona y los estrógenos bajan rápido. La caída prepara el desprendimiento del endometrio, es decir, la menstruación.',
            'Los niveles hormonales son parecidos en las mujeres que se sienten bien y en las que se sienten mal. Cambia la sensibilidad de cada una a estas variaciones.',
          ],
        },
        {
          title: 'En el cuerpo',
          text: [
            'Las señales más comunes son hinchazón, senos adoloridos, dolor de cabeza, cansancio, mal sueño, estreñimiento o diarrea y antojos.',
            'Los cólicos pueden empezar uno o dos días antes del sangrado.',
          ],
        },
        {
          title: 'Ánimo',
          text: [
            'Pueden aparecer irritabilidad, tristeza, ansiedad o cambios de ánimo. Se alivian a los pocos días de empezar el sangrado.',
            'Muchas mujeres no notan cambios de ánimo. Una revisión de 47 estudios no encontró pruebas claras de una baja premenstrual que valga para todas. Si ella está enojada, pregúntale el motivo y deja el ciclo fuera de la conversación.',
          ],
        },
        {
          title: 'Síndrome premenstrual y TDPM',
          text: [
            'Se habla de síndrome premenstrual, o SPM, cuando las molestias vuelven en los días antes del sangrado durante al menos tres ciclos seguidos y pesan en la vida diaria.',
            'El trastorno disfórico premenstrual, o TDPM, es una forma grave y afecta a menos del 5% de las mujeres en edad fértil. Trae ansiedad, desesperanza o rabia tan fuertes que afectan el trabajo y las relaciones. Se trata con medicamentos y psicoterapia.',
          ],
        },
        {
          title: 'Qué ayuda',
          text: [
            'Actividad física regular, unas ocho horas de sueño y comidas pequeñas y frecuentes.',
            'Menos cafeína, alcohol y sal en las dos semanas antes del sangrado.',
            'Un diario de síntomas durante dos o tres ciclos, útil también para el médico. Las señales que registras en Lunaria le pueden servir a ella para completarlo.',
          ],
        },
        {
          title: 'Cuándo consultar a un médico',
          text: [
            'Si las molestias le hacen difícil trabajar, dormir o estar con los demás. Si habla de hacerse daño o de no querer vivir, quédate con ella y llama de inmediato a los servicios de emergencia.',
          ],
        },
      ],
    },
  },
};
