import { explainEn } from './explain.en';
import { libraryEn } from './library.en';
import { moreEn } from './more.en';
import { quizEn } from './quiz.en';
import { guideEn } from './guide.en';
import type { BackupErrorCode } from '../domain/backup';
import type { Insight } from '../domain/insights';
import type { MoonPhase } from '../domain/moon';
import type { Mood, Phase, Signal } from '../domain/types';
import { decimal, makeDates } from './dates';
import type { Strings } from './it';
import { localizeTips } from './tips';
import { TIPS_EN } from './tips.en';

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const dates = makeDates({
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  months,
  monthsShort,
  weekdayInitials: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  dayMonth: (day, month) => `${day} ${month}`,
  withYear: (dayMonth, year) => `${dayMonth} ${year}`,
  // il mese in lettere: 3/4 vuol dire due date diverse a Londra e a New York
  numeric: (day, month1, year) => `${day} ${monthsShort[month1 - 1]} ${year}`,
});

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const days = (n: number) => count(n, 'day', 'days');

const mood: Record<Mood, string> = {
  serena: 'calm',
  stanca: 'tired',
  nervosa: 'irritable',
  giu: 'down',
  affettuosa: 'loving',
  piccante: 'flirty',
};

const signalPhrase: Record<Signal, string> = {
  dolori: 'cramps',
  testa: 'a headache',
  stanchezza: 'tiredness',
  sonno: 'restless sleep',
  gonfiore: 'bloating',
  nausea: 'nausea',
  schiena: 'back pain',
  seno: 'sore breasts',
  acne: 'acne',
  voglie: 'food cravings',
};

const phaseWhen: Record<Phase, string> = {
  mestruale: 'During her period',
  follicolare: 'After her period',
  ovulazione: 'Around ovulation',
  luteale: 'In the second half of the cycle',
  premestruale: 'In the days before her period',
};

function insight(i: Insight): { title: string; detail: string } {
  switch (i.kind) {
    case 'regular':
      return { title: 'Regular cycles', detail: `The last ${i.cycles} cycles lasted ${days(i.average)} on average.` };
    case 'irregular':
      return { title: 'Variable cycles', detail: `The last ${i.cycles} cycles lasted between ${i.min} and ${i.max} days.` };
    case 'period':
      return { title: 'Period', detail: `It lasts ${days(i.average)} on average.` };
    case 'anomaly':
      return {
        title: i.direction === 'long' ? 'A longer cycle than usual' : 'A shorter cycle than usual',
        detail: `The cycle that started on ${dates.dayMonth(i.start)} lasted ${days(i.length)}; the usual length is ${i.average}.`,
      };
    case 'phaseSignal':
      return {
        title: phaseWhen[i.phase],
        detail: `You logged ${signalPhrase[i.signal]} on ${days(i.count)}, in ${count(i.cycles, 'cycle', 'different cycles')}.`,
      };
    case 'phaseMood':
      return {
        title: phaseWhen[i.phase],
        detail: `She was ${mood[i.mood]} ${count(Math.round(i.share * i.count), 'time', 'times')} out of ${i.count}.`,
      };
    case 'followed':
      return {
        title: 'After a tip you followed',
        detail: `She was in a good mood the next day ${count(i.good, 'time', 'times')} out of ${i.count}, and on other days ${count(i.otherGood, 'time', 'times')} out of ${i.otherCount}.`,
      };
  }
}

const backupErrors: Record<BackupErrorCode, string> = {
  notJson: 'The file is not JSON.',
  notLunaria: 'The file is not a Lunaria backup.',
  version: 'This version of Lunaria cannot read the backup.',
  backup: 'The backup is not valid.',
  cycles: 'The list of cycles is not valid.',
  cycle: 'One of the cycles is not valid.',
  cycleStart: 'The start date of a cycle is not valid.',
  cycleEnd: 'The end date of a cycle is not valid.',
  cycleOrder: 'One of the cycles ends before it starts.',
  days: 'The list of days is not valid.',
  day: 'One of the days is not valid.',
  dayDate: 'The date of a day is not valid.',
  mood: 'One of the moods is not valid.',
  signals: 'The signs of a day are not valid.',
  votes: 'The list of votes is not valid.',
  vote: 'One of the votes is not valid.',
  settings: 'The settings are not valid.',
  setting: 'One of the settings is not valid.',
  notes: 'The notes are not valid.',
  note: 'One of the notes is not valid.',
  dates: 'The list of dates is not valid.',
  date: 'One of the important dates is not valid.',
  profile: 'Her profile is not valid.',
  bookmarks: 'The bookmarks are not valid.',
  quiz: 'The quiz answers are not valid.',
};

export const en: Strings = {
  ...dates,

  tips: localizeTips(TIPS_EN),
  phaseWhy: {
    mestruale: 'During her period she has less energy and often some pain.',
    follicolare: 'After her period her energy starts to rise again.',
    ovulazione: 'Around ovulation she has more energy and more desire.',
    luteale: 'In the second half of the cycle her energy fades little by little.',
    premestruale: 'In the days before her period she is more tired and more sensitive.',
  },

  plants: {
    mestruale: 'Poppy',
    follicolare: 'Lunaria',
    ovulazione: 'Belladonna',
    luteale: 'Mandrake',
    premestruale: 'Monkshood',
  },
  plantNote: {
    mestruale: {
      latin: 'Papaver somniferum',
      fact: 'The opium poppy has been a source of sedatives and painkillers for centuries.',
    },
    follicolare: {
      latin: 'Lunaria annua',
      fact: 'Lunaria owes its name to its seed pods, pale discs that recall the moon.',
    },
    ovulazione: {
      latin: 'Atropa belladonna',
      fact: 'In the Renaissance, belladonna juice was used to dilate the pupils.',
    },
    luteale: {
      latin: 'Mandragora officinarum',
      fact: 'The mandrake root resembles a human figure, and in antiquity it was used as a sleeping draught.',
    },
    premestruale: {
      latin: 'Aconitum napellus',
      fact: 'Monkshood flowers in the mountains in late summer and is among the most poisonous plants in Europe.',
    },
  },
  /** Al posto di motivo e scheda della fase, quando lei usa un contraccettivo ormonale. */
  hormonal: {
    title: 'With hormonal contraception',
    why: 'The reading follows the moods you logged.',
    body: [
      'Hormonal contraceptives usually stop ovulation and keep hormones steadier. The phases of a natural cycle do not apply.',
      'The thermometer starts from the middle and moves with the moods and signs you log.',
    ],
    support: ['Log her mood on quiet days too.'],
  },
  /** Le schede complete, da leggere: schermate «Le fasi del ciclo» e fase. */
  guide: guideEn,
  explain: explainEn,
  phaseGuide: {
    mestruale: {
      title: 'During her period',
      body: [
        'Hormones are at their lowest point of the month and the uterus contracts to shed its lining. This brings cramps, tiredness and sometimes a headache.',
        'In the first two days the flow is heavier and the discomfort is usually greater.',
      ],
      support: [
        'Keep a hot-water bottle and the supplies she uses at home.',
        'Take on the practical errands of the day.',
        'Suggest quiet evenings and let her choose the plan.',
      ],
    },
    follicolare: {
      title: 'After her period',
      body: [
        'Oestrogen rises day by day. With it come more energy, a wish to go out and a better mood.',
        'This is the best time to schedule plans and new activities.',
      ],
      support: ['Plan an outing or something to do together.', 'Suggest a place or a dish you have not tried yet.'],
    },
    ovulazione: {
      title: 'Around ovulation',
      body: [
        'Oestrogen peaks. Desire and self-confidence are often at their highest of the month.',
        'Some women feel a slight twinge on one side of the lower abdomen.',
      ],
      support: ['Give her time and attention.', 'Plan an evening out for the two of you.'],
    },
    luteale: {
      title: 'In the second half of the cycle',
      body: [
        'After ovulation, progesterone increases and has a calming effect. Energy fades little by little and the need for quiet grows.',
        'Appetite can grow too, above all for sweets and carbohydrates.',
      ],
      support: ['Choose plans at home over crowded ones.', 'Cook something filling yourself.'],
    },
    premestruale: {
      title: 'In the days before her period',
      body: [
        'Oestrogen and progesterone fall quickly. The drop can bring irritability, bloating, sore breasts and disturbed sleep.',
        'Tiredness and poor sleep can make a reaction sharper.',
      ],
      support: [
        'Leave the discussions that can wait until after her period.',
        'Get the supplies for her period ready in advance.',
        'Offer her company and patience.',
      ],
    },
  },

  mood,
  band: { 0: 'cuddles', 1: 'tenderness', 2: 'balance', 3: 'warmth', 4: 'spicy' },
  signal: {
    dolori: 'Cramps',
    testa: 'Headache',
    stanchezza: 'Tiredness',
    sonno: 'Restless sleep',
    gonfiore: 'Bloating',
    nausea: 'Nausea',
    schiena: 'Back pain',
    seno: 'Sore breasts',
    acne: 'Acne',
    voglie: 'Food cravings',
  },

  notifications: {
    band: {
      0: [
        'A blanket, a herbal tea and her favourite series tonight.',
        'Bring more patience than usual today.',
        'Offer her a shoulder massage tonight.',
      ],
      1: [
        'When you get home, a long hug before any question.',
        'Suggest a walk after dinner.',
        'Text her in the middle of the afternoon.',
      ],
      2: [
        'A quiet dinner tonight, chosen together.',
        'Ask her how today went and hear her out.',
        'Suggest a plan for the weekend.',
      ],
      3: [
        'No hurry to get to sleep tonight.',
        'A compliment in a low voice, when she least expects it.',
        'Put your phone away early tonight.',
      ],
      4: ['Keep the evening free.', 'The first move is yours today.', 'Dinner can wait tonight.'],
    },
    arriving: ['Stock up on herbal tea and dark chocolate.', 'Check that there is a hot-water bottle at home.'],
    arrivingWithSupplies: 'Over the next few days, keep at home: {nota}.',
    lateFirst: 'Period expected yesterday.',
    late: ['The period is still late.'],
    dateSoon: 'In three days: {nota}.',
    giftSoon: 'In two weeks, {nota}: go over the gift ideas.',
    moonSoon: 'The full moon is in three days.',
    moonSoonWithNote: 'The full moon is in three days: {nota}.',
    discreet: 'New update',
    joinLabels: (labels) => (labels.length < 2 ? labels.join('') : `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`),
  },
  notificationActions: {
    started: 'It started',
    notYet: 'Not yet',
    mood: { serena: 'Calm', stanca: 'Tired', nervosa: 'Irritable', giu: 'Down', affettuosa: 'Loving', piccante: 'Flirty' },
  },

  insight,
  library: libraryEn,
  quiz: quizEn,
  more: moreEn,
  decimal: (n: number) => decimal(n, '.'),
  backupErrors,

  common: { days, close: 'Close', cancel: 'Cancel', save: 'Save', back: 'Back', saveFailed: 'Could not save' },

  tabs: { index: 'Today', calendar: 'Calendar', her: 'Her', settings: 'Settings' },

  onboarding: {
    question: 'When did her last period start?',
    pick: 'Choose a day',
    started: (date) => `Started ${date}`,
    unknown: 'I don’t remember',
  },

  lock: { prompt: 'Unlock Lunaria', unlock: 'Unlock' },

  today: {
    startedToday: 'Her period started today',
    nextCycle: (n, approximate) => {
      if (n > 1) return `Next period in ${approximate ? 'about ' : ''}${days(n)}`;
      if (n === 1) return 'Next period expected tomorrow';
      if (n === 0) return 'Next period expected today';
      return `Period ${days(-n)} late`;
    },
    explainPhase: 'Explains this phase',
    tipTitle: 'Today’s tip',
    tipQuestion: 'Was it useful?',
    yes: 'Yes',
    no: 'No',
    tipUseful: 'Useful tip',
    tipNotUseful: 'Don’t repeat this tip',
    doneQuestion: 'Did you follow it?',
    done: 'Done',
    doneLabel: 'Tip followed',
    giftsTitle: 'Gift ideas',
    outlookTitle: 'Next days',
    cycle: 'Period',
    intimacy: 'Intimacy',
    mood: 'Mood',
    cycleStart: 'It started today',
    cycleUndoStart: 'Remove today’s start',
    cycleEnd: 'It ended today',
    cycleEnded: 'End logged today',
    otherDays: 'For other days, use the calendar.',
    dial: (day) => `Day ${day} of the cycle`,
    thermometer: (band) => `Thermometer: ${band}`,
    outlook: (date, band) => `${date}: ${band}`,
    outlookCycle: ', period expected',
    outlookPlant: (plant) => `, ${plant} begins`,
    plantsTitle: 'The plants of the cycle',
  },

  moodSheet: { title: 'How is she today?', intro: 'Pick one. You can change it at any time.', signals: 'Signs' },

  calendar: {
    hint: 'Press and hold a day to log intimacy',
    forecastHint: 'Tap a future day to see the forecast',
    outing: 'For a night out',
    thermometer: 'Thermometer',
    periodChance: 'Chance of her period',
    confidence: 'Reliability',
    confidenceLevel: { high: 'high', medium: 'medium', low: 'low' },
    tooFar: 'This day is too far away for a forecast.',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    legendCycle: 'period',
    legendPredicted: 'expected',
    legendOvulation: 'ovulation',
    legendIntimacy: 'intimacy',
    monthTitle: 'The month',
    cycleStart: 'Period start',
    nextCycle: 'Next period',
    about: (date) => `about ${date}`,
    ovulation: 'Ovulation',
    intimacies: 'Intimacy',
    topMood: 'Most frequent mood',
    closeDay: 'Close the day',
    phase: 'Phase',
    predictedPlant: (plant) => `${plant}, expected`,
    readPhase: 'Opens the guide to this phase',
    mood: 'Mood',
    signals: 'Signs',
    intimacy: 'Intimacy',
    cycle: 'Period',
    mark: 'Log',
    marked: '✓ logged',
    endsHere: 'Ends here',
    endedHere: '✓ ends here',
    startsHere: 'Starts here',
    startedHere: '✓ starts here',
  },

  her: {
    title: 'Her',
    notes: 'Notes about her',
    notesEmpty: 'Food, flowers, supplies and important dates.',
    tips: 'Your tips',
    tipsNote: 'The ones you write and the ones you followed.',
    gifts: 'Gift ideas',
    giftsNote: 'Things she has mentioned.',
    forecastError: 'Forecast error',
    history: 'History',
    dates: 'Important dates',
    today: 'today',
    tomorrow: 'tomorrow',
    inDays: (date, n) => `${date}, in ${days(n)}`,
    noticed: 'What I noticed',
    noticedEmpty: 'Patterns appear after three cycles and a few logged moods.',
    stats: 'Statistics',
    statsEmpty: 'Statistics appear when the second cycle starts.',
    average: 'Average length',
    spread: 'Typical variation',
    range: 'Shortest and longest',
    rangeValue: (min, max) => `${min} and ${max} days`,
    period: 'Period',
    onAverage: (n) => `${days(n)} on average`,
    chart: (lengths) => `Length of the last ${count(lengths.length, 'cycle', 'cycles')}: ${lengths.join(', ')} days`,
    legendLength: 'cycle length',
    legendPeriod: 'period',
    legendAverage: 'average',
  },

  history: {
    title: 'History',
    empty: 'The history appears when you log the first period.',
    list: 'List',
    year: 'Year',
    prevYear: 'Previous year',
    nextYear: 'Next year',
    period: 'Period',
    intimacies: 'Intimacy',
    topMood: 'Most often',
    ongoing: (day) => `ongoing, day ${day}`,
    longer: 'Longer than usual',
    shorter: 'Shorter than usual',
    forecast: 'Compared with the forecast',
    /** `n`: giorni dopo (+) o prima (−) della data prevista. */
    forecastError: (n) => (n === 0 ? 'same day' : n > 0 ? `${days(n)} later` : `${days(-n)} earlier`),
    monthSummary: (month, n) => `${month}: ${count(n, 'period day', 'period days')}`,
    moon: 'Moon',
    moonIntro: 'A count of the days with a mood or a signal logged.',
    /** I quarti della lunazione: la luna nuova e la piena stanno al centro del loro. */
    moonWhen: { nuova: 'Around the new moon', crescente: 'Waxing moon', piena: 'Around the full moon', calante: 'Waning moon' } as Record<MoonPhase, string>,
    moonDays: (n) => count(n, 'day logged', 'days logged'),
    /** L'umore più frequente in un quarto: quante volte sul totale degli umori segnati. */
    moonShare: (mood, n, of) => `${mood}, ${n} of ${of}`,
    moonEmpty: 'It appears when you log a mood or a signal.',
  },

  notes: {
    title: 'Notes about her',
    intro: 'The tips and the reminder before her period use these notes. They stay on this phone.',
    fields: {
      food: { label: 'Favourite food', placeholder: 'for example, sushi' },
      flowers: { label: 'Flowers', placeholder: 'for example, peonies' },
      cheer: { label: 'Things that cheer her up', placeholder: 'for example, a walk by the sea' },
      supplies: { label: 'Supplies for her period', placeholder: 'for example, dark chocolate' },
    },
    dates: 'Important dates',
    remove: 'Remove',
    removeDate: (label) => `Remove ${label}`,
    dateLabelPlaceholder: 'her birthday',
    dateLabel: 'What you are celebrating',
    dayPlaceholder: 'dd/mm',
    day: 'Day and month',
    dateError: 'Write what you are celebrating and the day as dd\u2060/\u2060mm.',
    addDate: 'Add the date',
  },

  tipsScreen: {
    title: 'Your tips',
    intro: 'They join the collection and appear from the next day, when the thermometer is in the range you choose.',
    placeholder: 'for example, take her to the viewpoint at sunset',
    input: 'Your tip',
    band: 'When to suggest it',
    add: 'Add',
    remove: 'Remove',
    removeTip: (text) => `Remove ${text}`,
    followed: 'Tips you followed',
    followedIntro: 'The mood is from the next day.',
    noMood: 'not logged',
  },

  giftsScreen: {
    title: 'Gift ideas',
    intro: 'They come back in Today three weeks before an important date. A notification reminds you two weeks before, without naming them.',
    placeholder: 'for example, a pottery class',
    input: 'Gift idea',
    add: 'Add',
    remove: 'Remove',
    removeGift: (text) => `Remove ${text}`,
    given: 'Given',
    givenLabel: (text) => `Given: ${text}`,
    added: (date) => `noted on ${date}`,
  },

  settings: {
    title: 'Settings',
    notifications: 'Notifications',
    notificationsNote: 'At most three a week.',
    hour: 'Time',
    hourTitle: 'Notification time',
    hourLabel: (h) => `${h}:00`,
    discreet: 'Discreet version',
    discreetNote: 'Shows only “New update”.',
    daily: 'Daily notification',
    dailyNote: 'A sentence a day, on top of the others.',
    notifyCycle: 'Period coming and late',
    notifyBand: 'Thermometer change',
    notifyDates: 'Important dates and gifts',
    notifyMoon: 'Full moon',
    notifyMoonNote: 'Three days before.',
    forecast: 'Forecast',
    hormonal: 'Hormonal contraception',
    hormonalNote: 'Removes ovulation and phases: the thermometer follows the moods you log.',
    test: 'Send a test notification',
    phone: 'Phone',
    language: 'Language',
    languageAuto: 'Automatic',
    languageAutoNote: 'Follows the phone’s time zone and language.',
    widget: 'Add the widget to the Home screen',
    biometric: 'Fingerprint unlock',
    biometricNote: 'Asks for your fingerprint when the app opens.',
    backup: 'Backup',
    backupIntro: 'Your data stays on this phone. The backup is a JSON file you can keep wherever you like.',
    export: 'Export',
    import: 'Import',
    restore: 'Restore the latest copy',
    restoreNote: (date) => `Lunaria saves a copy on the phone once a week. The latest is from ${date}.`,
    version: (version, updated) => `Lunaria ${version}${updated ? `, updated on ${updated}` : ''}`,
    credits: 'Public-domain engravings by Köhler, Witte and Sibthorp. Code under the MIT licence.',
    blockedTitle: 'Notifications are blocked',
    blockedText: 'Turn them on for Lunaria in the Android settings.',
    noBiometricTitle: 'Fingerprint not available',
    noBiometricText: 'Add a fingerprint in the Android settings.',
    confirmBiometric: 'Confirm your fingerprint',
    exportDialog: 'Save the backup',
    exportFailed: 'Could not export',
    importTitle: 'Import the backup?',
    importText: (cycles, days_) =>
      `It contains ${count(cycles, 'cycle', 'cycles')} and ${count(days_, 'logged day', 'logged days')}. It will replace the current data.`,
    importInvalid: 'File not valid',
    restoreTitle: 'Restore the automatic copy?',
    restoreText: (date, cycles, days_) =>
      `The copy from ${date} contains ${count(cycles, 'cycle', 'cycles')} and ${count(days_, 'logged day', 'logged days')}. It will replace the current data.`,
    restoreAction: 'Restore',
    restoreInvalid: 'Could not read the copy',
    testFailed: 'Notification not sent',
    permissionDenied: 'Lunaria does not have permission to send notifications.',
  },

  moon: {
    title: 'Moon',
    phase: { nuova: 'New moon', crescente: 'Waxing moon', piena: 'Full moon', calante: 'Waning moon' } as Record<MoonPhase, string>,
    /** Quanto manca alla prossima luna piena o nuova, da domani in poi. */
    upcoming: (kind, n) => `${kind === 'piena' ? 'Full' : 'New'} ${n === 1 ? 'tomorrow' : `in ${days(n)}`}`,
    lit: (percent) => `${percent}% lit`,
    open: 'Open the moon sheet',
    noteTitle: 'Your note',
    traditionTitle: 'According to tradition',
    traditionNote: 'These are customs from the farmers’ lunar calendar, and science does not confirm them.',
    /** Usanze per fase. La prima riguarda i capelli e compare anche in Oggi. */
    tradition: {
      nuova: [
        'Hair and plants are left to rest.',
        'Sowing and decanting are put off.',
      ],
      crescente: [
        'Hair cut in these days grows back quickly.',
        'Leaf and fruit vegetables are sown.',
        'Grafting is done.',
      ],
      piena: [
        'A cut on this day makes hair thicker.',
        'Aromatic herbs are gathered.',
        'Pruning is avoided.',
      ],
      calante: [
        'A cut in these days keeps its shape longer.',
        'After hair removal, hair grows back more slowly.',
        'Plants are pruned and wine is bottled.',
        'Potatoes, carrots and onions are sown.',
      ],
    } as Record<MoonPhase, readonly string[]>,
    notesRow: 'Moon notes',
    notesIntro: 'Write what happens in each phase. The note appears in the moon sheet.',
    notePlaceholder: 'Write a note',
    /** Coda della riga letta ad alta voce nei prossimi giorni. */
    outlook: (kind) => (kind === 'piena' ? ', full moon' : ', new moon'),
  },

  widget: { empty: 'Log the start of her period to get the tip of the day.' },
};
