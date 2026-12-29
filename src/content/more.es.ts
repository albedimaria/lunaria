import type { MoreStrings } from './more.it';

const dias = (n: number) => (n === 1 ? '1 día' : `${n} días`);

export const moreEs: MoreStrings = {
  quiz: {
    title: 'La pregunta de hoy',
    right: 'Respuesta correcta',
    wrong: 'La respuesta es otra',
    rightOption: 'correcta',
    yourOption: 'tu respuesta',
    read: (article) => `Leer: ${article}`,
  },

  her: {
    groupKnow: 'Entender',
    groupHer: 'Sobre ella',
    groupYou: 'Para ella',
    groupCycles: 'Sus ciclos',
  },

  profile: {
    title: 'Su ficha',
    note: 'Qué la reconforta, qué evitar, compañía o espacio.',
    intro: 'Para llenarla juntos, en un momento tranquilo. Las mejores palabras son las de ella. Se queda en este teléfono.',
    closeness: 'En los días difíciles prefiere',
    closenessOptions: { compagnia: 'Compañía', spazio: 'Espacio', dipende: 'Depende del día' },
    fields: {
      comfort: { label: 'Qué la reconforta', placeholder: 'por ejemplo, una cobija y una serie para ver juntos' },
      avoid: { label: 'Qué evitar', placeholder: 'por ejemplo, proponer soluciones cuando solo quiere desahogarse' },
      pain: { label: 'Qué le ayuda cuando tiene dolor', placeholder: 'por ejemplo, la bolsa de agua caliente' },
      signs: { label: 'Cómo se nota que es un día pesado', placeholder: 'por ejemplo, responde con pocas palabras' },
      talk: { label: 'Cómo prefiere hablar del tema', placeholder: 'por ejemplo, de noche, sin celulares' },
    },
    updated: (date) => `Actualizada el ${date}. Las preferencias cambian: revísenla de vez en cuando.`,
    inDay: 'De su ficha',
    howToTalk: 'Cómo hablar del tema',
  },

  report: {
    title: 'Resumen del ciclo',
    row: 'Resumen del último ciclo',
    ready: 'Se cerró un ciclo',
    readyText: (length) => `Duró ${dias(length)}. Mira los ánimos, las señales y la comparación con los anteriores.`,
    range: (from, to) => `Del ${from} al ${to}`,
    empty: 'El primer resumen aparece cuando empieza el ciclo siguiente.',
    length: 'Duración',
    period: 'Periodo',
    periodUnknown: 'final sin registrar',
    lengthDiff: (n, cycles) => {
      const of = cycles === 1 ? 'el ciclo anterior' : `el promedio de los ${cycles} ciclos anteriores`;
      if (n === 0) return `Igual que ${of}.`;
      return `${dias(Math.abs(n))} ${n > 0 ? 'más' : 'menos'} que ${of}.`;
    },
    first: 'Es el primer ciclo completo. La comparación empieza con el próximo.',
    moods: 'Ánimos',
    noMoods: 'Ningún ánimo registrado en este ciclo.',
    signals: 'Señales',
    noSignals: 'Ninguna señal registrada en este ciclo.',
    times: (n) => dias(n),
    usual: (average) => `por lo general ${average}`,
    missing: (signals) => `Presentes en los ciclos anteriores y ausentes en este: ${signals}.`,
    counts: 'Los recuentos dependen de cuánto registraste. Un ciclo con pocas notas parece más tranquilo de lo que fue.',
    forecast: 'Pronóstico',
    older: 'Ciclo anterior',
    newer: 'Ciclo siguiente',
    open: 'Abre el resumen',
  },

  ranges: {
    title: 'Fuera de los rangos habituales',
    one: {
      short: 'Este ciclo duró menos de 21 días.',
      long: 'Este ciclo duró más de 35 días.',
      period: 'El periodo duró más de 7 días.',
    },
    many: (kind, count, of) => {
      const what = kind === 'short' ? 'de menos de 21 días' : kind === 'long' ? 'de más de 35 días' : 'con un periodo de más de 7 días';
      return `Ciclos ${what}: ${count} de ${of}.`;
    },
    why: {
      short: 'Un ciclo corto de vez en cuando es común. Si se repite, un médico puede buscar el motivo.',
      long: 'El estrés, los viajes, las enfermedades y los cambios de peso pueden alargar un ciclo. Revisa también que no falte un inicio sin registrar. Si se repite, conviene hablarlo con un médico.',
      period: 'Si pasa a menudo o el sangrado es abundante, un médico puede evaluar las causas y revisar el hierro.',
    },
    note: 'Los rangos son los que indica el servicio de salud inglés. Salirse de ellos no es un diagnóstico.',
    read: 'Qué es normal y qué no',
  },

  worked: {
    title: 'Qué funcionó',
    note: 'Los consejos seguidos que salieron bien, fase por fase.',
    intro: 'Un consejo aparece aquí si marcaste que te sirvió o si al día siguiente registraste un buen ánimo. Es un recuento y no demuestra una causa.',
    empty: 'Marca «Hecho» debajo del consejo de Hoy y registra el ánimo del día siguiente. Los consejos que funcionaron aparecerán aquí.',
    times: (good, times) => (times === 1 ? 'salió bien, seguido una vez' : `salió bien ${good} de ${times}`),
    otherDays: 'Fuera del periodo',
  },

  consent: {
    title: 'Háblalo con ella',
    row: 'Consentimiento y privacidad',
    lead: 'Lunaria reúne información sobre otra persona. La mejor forma de empezar es contárselo.',
    sections: [
      {
        title: 'Antes de empezar',
        text: [
          'Explícale qué registras y por qué: entender mejor sus días y estar cerca de ella. Muéstrale la app, si quiere verla.',
          'Si prefiere que no la uses, respeta su decisión.',
        ],
      },
      {
        title: 'Qué le pertenece a ella',
        text: [
          'Ella decide qué compartir y puede cambiar de opinión en cualquier momento. Las previsiones no reemplazan sus palabras y no sirven para contradecirla.',
        ],
      },
      {
        title: 'Dónde están los datos',
        text: [
          'Se quedan en este teléfono. La app no se los envía a nadie.',
          'Puedes protegerlos con la huella y borrarlos todos desde Ajustes.',
        ],
      },
    ],
    start: 'Ya leí, continuar',
  },

  erase: {
    section: 'Datos y privacidad',
    label: 'Borrar todos los datos',
    note: 'Ciclos, ánimos, notas, ficha y copias automáticas.',
    title: '¿Borrar todos los datos?',
    text: 'Lunaria vuelve al primer inicio. Se borran los ciclos, los ánimos, las señales, las notas, la ficha de ella, los marcadores, las respuestas a las preguntas, las notificaciones programadas y las copias automáticas. Se conservan el idioma, el bloqueo con huella y las copias que guardaste fuera de la app. La operación no se puede deshacer.',
    action: 'Borrar todo',
    failedTitle: 'Borrado incompleto',
    failed: 'Los datos de la app se borraron. Es posible que haya quedado alguna copia automática. Toca «Borrar todo» para volver a intentarlo, o borra los datos de Lunaria desde los ajustes de Android.',
  },
};
