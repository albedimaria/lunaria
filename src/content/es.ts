import { explainEs } from './explain.es';
import { libraryEs } from './library.es';
import { moreEs } from './more.es';
import { quizEs } from './quiz.es';
import { guideEs } from './guide.es';
import type { BackupErrorCode } from '../domain/backup';
import type { Insight } from '../domain/insights';
import type { MoonPhase } from '../domain/moon';
import type { Mood, Phase, Signal } from '../domain/types';
import { decimal, makeDates } from './dates';
import type { Strings } from './it';
import { localizeTips } from './tips';
import { TIPS_ES } from './tips.es';

const dates = makeDates({
  weekdays: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  monthsShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  weekdayInitials: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  dayMonth: (day, month) => `${day} de ${month}`,
  withYear: (dayMonth, year) => `${dayMonth} de ${year}`,
  numeric: (day, month1, year) => `${day}/${month1}/${year}`,
});

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const days = (n: number) => count(n, 'día', 'días');

const mood: Record<Mood, string> = {
  serena: 'tranquila',
  stanca: 'cansada',
  nervosa: 'irritable',
  giu: 'decaída',
  affettuosa: 'cariñosa',
  piccante: 'coqueta',
};

const signalPhrase: Record<Signal, string> = {
  dolori: 'cólicos',
  testa: 'dolor de cabeza',
  stanchezza: 'cansancio',
  sonno: 'sueño inquieto',
  gonfiore: 'hinchazón',
  nausea: 'náuseas',
  schiena: 'dolor de espalda',
  seno: 'senos adoloridos',
  acne: 'acné',
  voglie: 'antojos',
};

const phaseWhen: Record<Phase, string> = {
  mestruale: 'En los días del periodo',
  follicolare: 'Después del periodo',
  ovulazione: 'Alrededor de la ovulación',
  luteale: 'En la segunda mitad del ciclo',
  premestruale: 'En los días antes del periodo',
};

function insight(i: Insight): { title: string; detail: string } {
  switch (i.kind) {
    case 'regular':
      return { title: 'Ciclos regulares', detail: `Los últimos ${i.cycles} ciclos duraron en promedio ${days(i.average)}.` };
    case 'irregular':
      return { title: 'Ciclos variables', detail: `Los últimos ${i.cycles} ciclos duraron entre ${i.min} y ${i.max} días.` };
    case 'period':
      return { title: 'Periodo', detail: `Dura en promedio ${days(i.average)}.` };
    case 'anomaly':
      return {
        title: i.direction === 'long' ? 'Ciclo más largo de lo normal' : 'Ciclo más corto de lo normal',
        detail: `El ciclo que empezó el ${dates.dayMonth(i.start)} duró ${days(i.length)}; normalmente dura ${i.average}.`,
      };
    case 'phaseSignal':
      return {
        title: phaseWhen[i.phase],
        detail: `Registraste ${signalPhrase[i.signal]} en ${days(i.count)}, en ${count(i.cycles, 'ciclo', 'ciclos distintos')}.`,
      };
    case 'phaseMood':
      return {
        title: phaseWhen[i.phase],
        detail: `Estuvo ${mood[i.mood]} ${count(Math.round(i.share * i.count), 'vez', 'veces')} de ${i.count}.`,
      };
    case 'followed':
      return {
        title: 'Después de seguir un consejo',
        detail: `Al día siguiente estuvo de buen ánimo ${count(i.good, 'vez', 'veces')} de ${i.count}; los demás días, ${count(i.otherGood, 'vez', 'veces')} de ${i.otherCount}.`,
      };
  }
}

const backupErrors: Record<BackupErrorCode, string> = {
  notJson: 'El archivo no es JSON.',
  notLunaria: 'El archivo no es una copia de Lunaria.',
  version: 'Esta versión de Lunaria no puede leer la copia.',
  backup: 'La copia no es válida.',
  cycles: 'La lista de ciclos no es válida.',
  cycle: 'Uno de los ciclos no es válido.',
  cycleStart: 'La fecha de inicio de un ciclo no es válida.',
  cycleEnd: 'La fecha de fin de un ciclo no es válida.',
  cycleOrder: 'Uno de los ciclos termina antes de empezar.',
  days: 'La lista de días no es válida.',
  day: 'Uno de los días no es válido.',
  dayDate: 'La fecha de un día no es válida.',
  mood: 'Uno de los ánimos no es válido.',
  signals: 'Las señales de un día no son válidas.',
  votes: 'La lista de votos no es válida.',
  vote: 'Uno de los votos no es válido.',
  settings: 'Los ajustes no son válidos.',
  setting: 'Uno de los ajustes no es válido.',
  notes: 'Las notas no son válidas.',
  note: 'Una de las notas no es válida.',
  dates: 'La lista de fechas no es válida.',
  date: 'Una de las fechas importantes no es válida.',
  profile: 'La ficha de ella no es válida.',
  bookmarks: 'Los marcadores no son válidos.',
  quiz: 'Las respuestas del quiz no son válidas.',
};

/** Spagnolo della Colombia, con il «tú». */
export const es: Strings = {
  ...dates,

  tips: localizeTips(TIPS_ES),
  phaseWhy: {
    mestruale: 'En los días del periodo ella tiene menos energía y a menudo algún dolor.',
    follicolare: 'Después del periodo su energía vuelve a subir.',
    ovulazione: 'Alrededor de la ovulación ella tiene más energía y más deseo.',
    luteale: 'En la segunda mitad del ciclo su energía baja poco a poco.',
    premestruale: 'En los días antes del periodo ella está más cansada y más sensible.',
  },

  plants: {
    mestruale: 'Amapola',
    follicolare: 'Lunaria',
    ovulazione: 'Belladona',
    luteale: 'Mandrágora',
    premestruale: 'Acónito',
  },
  plantNote: {
    mestruale: {
      latin: 'Papaver somniferum',
      fact: 'De la amapola real se obtienen desde hace siglos calmantes y analgésicos.',
    },
    follicolare: {
      latin: 'Lunaria annua',
      fact: 'La lunaria debe su nombre a sus frutos, discos claros que recuerdan la luna.',
    },
    ovulazione: {
      latin: 'Atropa belladonna',
      fact: 'En el Renacimiento, el jugo de belladona se usaba para dilatar las pupilas.',
    },
    luteale: {
      latin: 'Mandragora officinarum',
      fact: 'La raíz de la mandrágora recuerda una figura humana y en la Antigüedad se usaba como somnífero.',
    },
    premestruale: {
      latin: 'Aconitum napellus',
      fact: 'El acónito florece en la montaña a finales del verano y es una de las plantas más venenosas de Europa.',
    },
  },
  /** Al posto di motivo e scheda della fase, quando lei usa un contraccettivo ormonale. */
  hormonal: {
    title: 'Con un anticonceptivo hormonal',
    why: 'La lectura sigue los ánimos que registraste.',
    body: [
      'Los anticonceptivos hormonales suelen impedir la ovulación y mantienen las hormonas más estables. Las fases del ciclo natural no aplican.',
      'El termómetro parte del centro y se mueve con los ánimos y las señales que registras.',
    ],
    support: ['Registra su ánimo también en los días tranquilos.'],
  },
  /** Le schede complete, da leggere: schermate «Le fasi del ciclo» e fase. */
  guide: guideEs,
  explain: explainEs,
  phaseGuide: {
    mestruale: {
      title: 'En los días del periodo',
      body: [
        'Las hormonas están en su nivel más bajo del mes y el útero se contrae para eliminar el revestimiento. De ahí vienen los cólicos, el cansancio y a veces el dolor de cabeza.',
        'En los dos primeros días el flujo es más abundante y la molestia suele ser mayor.',
      ],
      support: [
        'Ten en casa una bolsa de agua caliente y los productos que ella usa.',
        'Encárgate de las tareas prácticas del día.',
        'Propón noches tranquilas y deja que ella escoja el plan.',
      ],
    },
    follicolare: {
      title: 'Después del periodo',
      body: [
        'Los estrógenos suben día a día. Con ellos vuelven la energía, las ganas de salir y el buen humor.',
        'Es el momento más adecuado para programar compromisos y actividades nuevas.',
      ],
      support: [
        'Organiza una salida o una actividad para hacer juntos.',
        'Propón un lugar o un plato que todavía no hayan probado.',
      ],
    },
    ovulazione: {
      title: 'Alrededor de la ovulación',
      body: [
        'Los estrógenos llegan a su pico. El deseo y la seguridad en sí misma suelen estar en su punto más alto del mes.',
        'Algunas mujeres sienten una punzada leve en un lado del bajo vientre.',
      ],
      support: ['Dedícale tiempo y atención.', 'Organiza una noche afuera para ustedes dos.'],
    },
    luteale: {
      title: 'En la segunda mitad del ciclo',
      body: [
        'Después de la ovulación aumenta la progesterona, que tiene un efecto calmante. La energía baja poco a poco y crece la necesidad de tranquilidad.',
        'También puede aumentar el hambre, sobre todo de dulces y carbohidratos.',
      ],
      support: ['Prefiere los planes en casa a los sitios llenos.', 'Cocina tú algo sustancioso.'],
    },
    premestruale: {
      title: 'En los días antes del periodo',
      body: [
        'Los estrógenos y la progesterona bajan rápido. La caída puede traer irritabilidad, hinchazón, senos adoloridos y mal sueño.',
        'El cansancio y el mal sueño pueden hacer más brusca una reacción.',
      ],
      support: [
        'Deja para después del periodo las discusiones que pueden esperar.',
        'Prepara con tiempo lo que ella necesita para los días del periodo.',
        'Ofrécele compañía y paciencia.',
      ],
    },
  },

  mood,
  band: { 0: 'mimos', 1: 'ternura', 2: 'equilibrio', 3: 'calidez', 4: 'picante' },
  signal: {
    dolori: 'Cólicos',
    testa: 'Dolor de cabeza',
    stanchezza: 'Cansancio',
    sonno: 'Sueño inquieto',
    gonfiore: 'Hinchazón',
    nausea: 'Náuseas',
    schiena: 'Dolor de espalda',
    seno: 'Senos adoloridos',
    acne: 'Acné',
    voglie: 'Antojos',
  },

  notifications: {
    band: {
      0: [
        'Esta noche, cobija, aromática y su serie preferida.',
        'Hoy ármate de más paciencia que de costumbre.',
        'Esta noche ofrécele un masaje en los hombros.',
      ],
      1: [
        'Al llegar a casa, un abrazo largo antes de cualquier pregunta.',
        'Proponle caminar un rato después de cenar.',
        'Escríbele un mensaje a media tarde.',
      ],
      2: [
        'Esta noche una cena tranquila, escogida entre los dos.',
        'Pregúntale cómo le fue hoy y escúchala hasta el final.',
        'Propón un plan para el fin de semana.',
      ],
      3: [
        'Esta noche no hay prisa por dormir.',
        'Un cumplido en voz baja, cuando no se lo espere.',
        'Esta noche apaga temprano el celular.',
      ],
      4: ['Deja libre la noche.', 'Hoy la iniciativa te toca a ti.', 'Esta noche la cena puede esperar.'],
    },
    arriving: ['Ten en casa aromáticas y chocolate amargo.', 'Revisa que en casa haya una bolsa de agua caliente.'],
    arrivingWithSupplies: 'En los próximos días ten en casa: {nota}.',
    lateFirst: 'El periodo se esperaba ayer.',
    late: ['El periodo sigue retrasado.'],
    dateSoon: 'En tres días: {nota}.',
    giftSoon: 'En dos semanas, {nota}: revisa las ideas de regalo.',
    moonSoon: 'En tres días hay luna llena.',
    moonSoonWithNote: 'En tres días hay luna llena: {nota}.',
    discreet: 'Nueva actualización',
    joinLabels: (labels) => {
      if (labels.length < 2) return labels.join('');
      const last = labels[labels.length - 1];
      // «y» diventa «e» davanti al suono i, ma non davanti a un dittongo come «hielo»
      const and = /^h?[ií](?![aeou])/i.test(last) ? 'e' : 'y';
      return `${labels.slice(0, -1).join(', ')} ${and} ${last}`;
    },
  },
  notificationActions: {
    started: 'Ya empezó',
    notYet: 'Todavía no',
    mood: {
      serena: 'Tranquila',
      stanca: 'Cansada',
      nervosa: 'Irritable',
      giu: 'Decaída',
      affettuosa: 'Cariñosa',
      piccante: 'Coqueta',
    },
  },

  insight,
  library: libraryEs,
  quiz: quizEs,
  more: moreEs,
  decimal: (n: number) => decimal(n, ','),
  backupErrors,

  common: { days, close: 'Cerrar', cancel: 'Cancelar', save: 'Guardar', back: 'Atrás', saveFailed: 'No se pudo guardar' },

  tabs: { index: 'Hoy', calendar: 'Calendario', her: 'Ella', settings: 'Ajustes' },

  onboarding: {
    question: '¿Cuándo empezó su último periodo?',
    pick: 'Escoge un día',
    started: (date) => `Empezó el ${date}`,
    unknown: 'No recuerdo',
  },

  lock: { prompt: 'Desbloquea Lunaria', unlock: 'Desbloquear' },

  today: {
    startedToday: 'El periodo empezó hoy',
    nextCycle: (n, approximate) => {
      if (n > 1) return `El próximo periodo en ${approximate ? 'unos ' : ''}${days(n)}`;
      if (n === 1) return 'El próximo periodo se espera mañana';
      if (n === 0) return 'El próximo periodo se espera hoy';
      return `Periodo con ${days(-n)} de retraso`;
    },
    explainPhase: 'Explica esta fase',
    tipTitle: 'El consejo de hoy',
    tipQuestion: '¿Te sirvió?',
    yes: 'Sí',
    no: 'No',
    tipUseful: 'Consejo útil',
    tipNotUseful: 'No repetir este consejo',
    doneQuestion: '¿Lo seguiste?',
    done: 'Hecho',
    doneLabel: 'Consejo seguido',
    giftsTitle: 'Ideas de regalo',
    outlookTitle: 'Próximos días',
    cycle: 'Periodo',
    intimacy: 'Intimidad',
    mood: 'Ánimo',
    cycleStart: 'Empezó hoy',
    cycleUndoStart: 'Quitar el inicio de hoy',
    cycleEnd: 'Terminó hoy',
    cycleEnded: 'Fin registrado hoy',
    otherDays: 'Para los demás días usa el calendario.',
    dial: (day) => `Día ${day} del ciclo`,
    thermometer: (band) => `Termómetro: ${band}`,
    outlook: (date, band) => `${date}: ${band}`,
    outlookCycle: ', periodo previsto',
    outlookPlant: (plant) => `, empieza ${plant}`,
    plantsTitle: 'Las plantas del ciclo',
  },

  moodSheet: { title: '¿Cómo está hoy?', intro: 'Escoge una opción. La puedes cambiar cuando quieras.', signals: 'Señales' },

  calendar: {
    hint: 'Mantén presionado un día para registrar intimidad',
    forecastHint: 'Toca un día futuro para ver el pronóstico',
    outing: 'Para una salida',
    thermometer: 'Termómetro',
    periodChance: 'Probabilidad del periodo',
    confidence: 'Confiabilidad',
    confidenceLevel: { high: 'alta', medium: 'media', low: 'baja' },
    tooFar: 'El día está demasiado lejos para un pronóstico.',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    legendCycle: 'periodo',
    legendPredicted: 'previsto',
    legendOvulation: 'ovulación',
    legendIntimacy: 'intimidad',
    monthTitle: 'El mes',
    cycleStart: 'Inicio del periodo',
    nextCycle: 'Próximo periodo',
    about: (date) => `hacia el ${date}`,
    ovulation: 'Ovulación',
    intimacies: 'Intimidad',
    topMood: 'Ánimo más frecuente',
    closeDay: 'Cerrar el día',
    phase: 'Fase',
    predictedPlant: (plant) => `${plant}, prevista`,
    readPhase: 'Abre la guía de esta fase',
    mood: 'Ánimo',
    signals: 'Señales',
    intimacy: 'Intimidad',
    cycle: 'Periodo',
    mark: 'Registrar',
    marked: '✓ registrada',
    endsHere: 'Termina aquí',
    endedHere: '✓ termina aquí',
    startsHere: 'Empieza aquí',
    startedHere: '✓ empieza aquí',
  },

  her: {
    title: 'Ella',
    notes: 'Notas sobre ella',
    notesEmpty: 'Comida, flores, provisiones y fechas importantes.',
    tips: 'Tus consejos',
    tipsNote: 'Los que escribes tú y los que seguiste.',
    gifts: 'Ideas de regalo',
    giftsNote: 'Las cosas que ella mencionó.',
    forecastError: 'Error del pronóstico',
    history: 'Historial',
    dates: 'Fechas importantes',
    today: 'hoy',
    tomorrow: 'mañana',
    inDays: (date, n) => `${date}, en ${days(n)}`,
    noticed: 'Lo que noté',
    noticedEmpty: 'Las tendencias aparecen después de tres ciclos y algunos ánimos registrados.',
    stats: 'Estadísticas',
    statsEmpty: 'Las estadísticas aparecen cuando empieza el segundo ciclo.',
    average: 'Duración promedio',
    spread: 'Variación típica',
    range: 'Más corto y más largo',
    rangeValue: (min, max) => `${min} y ${max} días`,
    period: 'Periodo',
    onAverage: (n) => `${days(n)} en promedio`,
    chart: (lengths) =>
      `Duración ${lengths.length === 1 ? 'del último ciclo' : `de los últimos ${lengths.length} ciclos`}: ${lengths.join(', ')} días`,
    legendLength: 'duración del ciclo',
    legendPeriod: 'periodo',
    legendAverage: 'promedio',
  },

  history: {
    title: 'Historial',
    empty: 'El historial aparece cuando registras el primer periodo.',
    list: 'Lista',
    year: 'Año',
    prevYear: 'Año anterior',
    nextYear: 'Año siguiente',
    period: 'Periodo',
    intimacies: 'Intimidad',
    topMood: 'Más a menudo',
    ongoing: (day) => `en curso, día ${day}`,
    longer: 'Más largo de lo normal',
    shorter: 'Más corto de lo normal',
    forecast: 'Frente al pronóstico',
    /** `n`: giorni dopo (+) o prima (−) della data prevista. */
    forecastError: (n) => (n === 0 ? 'mismo día' : n > 0 ? `${days(n)} después` : `${days(-n)} antes`),
    monthSummary: (month, n) => `${month}: ${count(n, 'día de periodo', 'días de periodo')}`,
    moon: 'Luna',
    moonIntro: 'Un recuento de los días con un ánimo o una señal registrados.',
    /** I quarti della lunazione: la luna nuova e la piena stanno al centro del loro. */
    moonWhen: { nuova: 'Alrededor de la luna nueva', crescente: 'Luna creciente', piena: 'Alrededor de la luna llena', calante: 'Luna menguante' } as Record<MoonPhase, string>,
    moonDays: (n) => count(n, 'día registrado', 'días registrados'),
    /** L'umore più frequente in un quarto: quante volte sul totale degli umori segnati. */
    moonShare: (mood, n, of) => `${mood}, ${n} de ${of}`,
    moonEmpty: 'Aparece cuando registras un ánimo o una señal.',
  },

  notes: {
    title: 'Notas sobre ella',
    intro: 'Los consejos y el recordatorio antes del periodo usan estas notas. Se quedan en este teléfono.',
    fields: {
      food: { label: 'Comida preferida', placeholder: 'por ejemplo, el sushi' },
      flowers: { label: 'Flores', placeholder: 'por ejemplo, los girasoles' },
      cheer: { label: 'Cosas que le levantan el ánimo', placeholder: 'por ejemplo, ir al parque' },
      supplies: { label: 'Provisiones para los días del periodo', placeholder: 'por ejemplo, aromáticas' },
    },
    dates: 'Fechas importantes',
    remove: 'Quitar',
    removeDate: (label) => `Quitar ${label}`,
    dateLabelPlaceholder: 'su cumpleaños',
    dateLabel: 'Qué se celebra',
    dayPlaceholder: 'dd/mm',
    day: 'Día y mes',
    dateError: 'Escribe qué se celebra y el día con el formato dd\u2060/\u2060mm.',
    addDate: 'Agregar la fecha',
  },

  tipsScreen: {
    title: 'Tus consejos',
    intro: 'Se suman a la colección y aparecen desde el día siguiente, cuando el termómetro está en el rango que escoges.',
    placeholder: 'por ejemplo, llévala al mirador al atardecer',
    input: 'Tu consejo',
    band: 'Cuándo proponerlo',
    add: 'Agregar',
    remove: 'Quitar',
    removeTip: (text) => `Quitar ${text}`,
    followed: 'Consejos seguidos',
    followedIntro: 'El ánimo es el del día siguiente.',
    noMood: 'sin registrar',
  },

  giftsScreen: {
    title: 'Ideas de regalo',
    intro: 'Vuelven a aparecer en Hoy tres semanas antes de una fecha importante. Una notificación te las recuerda dos semanas antes, sin nombrarlas.',
    placeholder: 'por ejemplo, un curso de cerámica',
    input: 'Idea de regalo',
    add: 'Agregar',
    remove: 'Quitar',
    removeGift: (text) => `Quitar ${text}`,
    given: 'Regalado',
    givenLabel: (text) => `Regalado: ${text}`,
    added: (date) => `anotada el ${date}`,
  },

  settings: {
    title: 'Ajustes',
    notifications: 'Notificaciones',
    notificationsNote: 'Máximo tres por semana.',
    hour: 'Hora',
    hourTitle: 'Hora de las notificaciones',
    hourLabel: (h) => `${h}:00`,
    discreet: 'Versión discreta',
    discreetNote: 'Muestra solo «Nueva actualización».',
    daily: 'Notificación diaria',
    dailyNote: 'Una frase al día, además de las otras.',
    notifyCycle: 'Periodo cercano y retraso',
    notifyBand: 'Cambio del termómetro',
    notifyDates: 'Fechas importantes y regalos',
    notifyMoon: 'Luna llena',
    notifyMoonNote: 'Tres días antes.',
    forecast: 'Pronóstico',
    hormonal: 'Anticonceptivo hormonal',
    hormonalNote: 'Quita la ovulación y las fases: el termómetro sigue los ánimos registrados.',
    test: 'Enviar notificación de prueba',
    phone: 'Teléfono',
    language: 'Idioma',
    languageAuto: 'Automático',
    languageAutoNote: 'Sigue la zona horaria y el idioma del teléfono.',
    widget: 'Agregar el widget a la pantalla de inicio',
    biometric: 'Desbloqueo con huella',
    biometricNote: 'Pide la huella al abrir la app.',
    backup: 'Copia de seguridad',
    backupIntro: 'Los datos se quedan en este teléfono. La copia es un archivo JSON que puedes guardar donde prefieras.',
    export: 'Exportar',
    import: 'Importar',
    restore: 'Restaurar la última copia',
    restoreNote: (date) => `Lunaria guarda una copia en el teléfono una vez por semana. La última es del ${date}.`,
    version: (version, updated) => `Lunaria ${version}${updated ? `, actualizada el ${updated}` : ''}`,
    credits: 'Grabados de Köhler, Witte y Sibthorp, de dominio público. Código con licencia MIT.',
    blockedTitle: 'Notificaciones bloqueadas',
    blockedText: 'Actívalas para Lunaria en los ajustes de Android.',
    noBiometricTitle: 'Huella no disponible',
    noBiometricText: 'Registra una huella en los ajustes de Android.',
    confirmBiometric: 'Confirma la huella',
    exportDialog: 'Guardar la copia',
    exportFailed: 'No se pudo exportar',
    importTitle: '¿Importar la copia?',
    importText: (cycles, days_) =>
      `Contiene ${count(cycles, 'ciclo', 'ciclos')} y ${count(days_, 'día registrado', 'días registrados')}. Reemplazará los datos actuales.`,
    importInvalid: 'Archivo no válido',
    restoreTitle: '¿Restaurar la copia automática?',
    restoreText: (date, cycles, days_) =>
      `La copia del ${date} contiene ${count(cycles, 'ciclo', 'ciclos')} y ${count(days_, 'día registrado', 'días registrados')}. Reemplazará los datos actuales.`,
    restoreAction: 'Restaurar',
    restoreInvalid: 'No se pudo leer la copia',
    testFailed: 'Notificación no enviada',
    permissionDenied: 'Lunaria no tiene permiso para enviar notificaciones.',
  },

  moon: {
    title: 'Luna',
    phase: { nuova: 'Luna nueva', crescente: 'Luna creciente', piena: 'Luna llena', calante: 'Luna menguante' } as Record<MoonPhase, string>,
    /** Quanto manca alla prossima luna piena o nuova, da domani in poi. */
    upcoming: (kind, n) => `${kind === 'piena' ? 'Llena' : 'Nueva'} ${n === 1 ? 'mañana' : `en ${days(n)}`}`,
    lit: (percent) => `Iluminada al ${percent} %`,
    open: 'Abrir la ficha de la luna',
    noteTitle: 'Tu nota',
    traditionTitle: 'Según la tradición',
    traditionNote: 'Son costumbres del calendario lunar campesino y la ciencia no las confirma.',
    /** Usanze per fase. La prima riguarda i capelli e compare anche in Oggi. */
    tradition: {
      nuova: [
        'El pelo y las plantas se dejan descansar.',
        'Se aplazan siembras y trasiegos.',
      ],
      crescente: [
        'El pelo cortado en estos días crece rápido.',
        'Se siembran las hortalizas de hoja y de fruto.',
        'Se hacen los injertos.',
      ],
      piena: [
        'Un corte en este día deja el pelo más espeso.',
        'Se recogen las hierbas aromáticas.',
        'Se evita podar.',
      ],
      calante: [
        'Un corte en estos días conserva la forma más tiempo.',
        'Después de la depilación el vello crece más lento.',
        'Se podan las plantas y se embotella el vino.',
        'Se siembran papas, zanahorias y cebollas.',
      ],
    } as Record<MoonPhase, readonly string[]>,
    notesRow: 'Notas sobre la luna',
    notesIntro: 'Escribe qué pasa en cada fase. La nota aparece en la ficha de la luna.',
    notePlaceholder: 'Escribe una nota',
    /** Coda della riga letta ad alta voce nei prossimi giorni. */
    outlook: (kind) => (kind === 'piena' ? ', luna llena' : ', luna nueva'),
  },

  widget: { empty: 'Registra el inicio del periodo para ver el consejo del día.' },
};
