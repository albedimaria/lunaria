import { explainIt } from './explain.it';
import { libraryIt } from './library.it';
import { moreIt } from './more.it';
import { quizIt } from './quiz.it';
import { guideIt } from './guide.it';
import type { BackupErrorCode } from '../domain/backup';
import type { Insight } from '../domain/insights';
import type { NotificationLines } from '../domain/notifications';
import type { MoonPhase } from '../domain/moon';
import type { Band, Mood, NoteField, Phase, Signal, Tip } from '../domain/types';
import { decimal, makeDates } from './dates';
import { TIPS } from './tips';

const dates = makeDates({
  weekdays: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'],
  months: [
    'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre',
  ],
  monthsShort: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
  weekdayInitials: ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
  dayMonth: (day, month) => `${day} ${month}`,
  withYear: (dayMonth, year) => `${dayMonth} ${year}`,
  numeric: (day, month1, year) => `${day}/${month1}/${year}`,
});

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const days = (n: number) => count(n, 'giorno', 'giorni');

/** «il 17 dicembre», ma «l’8 marzo», «l’11 marzo» e «l’1 marzo». */
const withArticle = (date: string) => (/^(1|8|11) /.test(date) ? `l’${date}` : `il ${date}`);

const mood: Record<Mood, string> = {
  serena: 'serena',
  stanca: 'stanca',
  nervosa: 'nervosa',
  giu: 'giù',
  affettuosa: 'affettuosa',
  piccante: 'piccante',
};

/** Il segnale dentro una frase, in minuscolo. */
const signalPhrase: Record<Signal, string> = {
  dolori: 'dolori',
  testa: 'mal di testa',
  stanchezza: 'stanchezza',
  sonno: 'sonno agitato',
  gonfiore: 'gonfiore',
  nausea: 'nausea',
  schiena: 'mal di schiena',
  seno: 'seno dolente',
  acne: 'acne',
  voglie: 'voglie di cibo',
};

/** Come si chiama una fase in una frase sull'umore. */
const phaseWhen: Record<Phase, string> = {
  mestruale: 'Nei giorni del ciclo',
  follicolare: 'Dopo il ciclo',
  ovulazione: 'Intorno all’ovulazione',
  luteale: 'Nella seconda metà del ciclo',
  premestruale: 'Nei giorni prima del ciclo',
};

function insight(i: Insight): { title: string; detail: string } {
  switch (i.kind) {
    case 'regular':
      return { title: 'Cicli regolari', detail: `Negli ultimi ${i.cycles} cicli la durata media è di ${i.average} giorni.` };
    case 'irregular':
      return { title: 'Cicli variabili', detail: `Negli ultimi ${i.cycles} cicli la durata va da ${i.min} a ${i.max} giorni.` };
    case 'period':
      return { title: 'Mestruazione', detail: `Dura in media ${i.average} giorni.` };
    case 'anomaly':
      return {
        title: i.direction === 'long' ? 'Ciclo più lungo del solito' : 'Ciclo più corto del solito',
        detail: `Il ciclo iniziato ${withArticle(dates.dayMonth(i.start))} è durato ${i.length} giorni; di solito ne dura ${i.average}.`,
      };
    case 'phaseSignal':
      return {
        title: phaseWhen[i.phase],
        detail: `Hai segnato ${signalPhrase[i.signal]} in ${i.count} giorni, in ${i.cycles} cicli diversi.`,
      };
    case 'phaseMood':
      return {
        title: phaseWhen[i.phase],
        detail: `È stata ${mood[i.mood]} ${Math.round(i.share * i.count)} volte su ${i.count}.`,
      };
    case 'followed':
      return {
        title: 'Dopo un consiglio seguito',
        detail: `Il giorno dopo era di buon umore ${count(i.good, 'volta', 'volte')} su ${i.count}, negli altri giorni ${count(i.otherGood, 'volta', 'volte')} su ${i.otherCount}.`,
      };
  }
}

const backupErrors: Record<BackupErrorCode, string> = {
  notJson: 'il file non è JSON',
  notLunaria: 'il file non è un backup di Lunaria',
  version: 'versione del backup non supportata',
  backup: 'backup non valido',
  cycles: 'elenco dei cicli non valido',
  cycle: 'ciclo non valido',
  cycleStart: 'data di inizio ciclo non valida',
  cycleEnd: 'data di fine ciclo non valida',
  cycleOrder: 'il ciclo finisce prima di iniziare',
  days: 'elenco dei giorni non valido',
  day: 'giorno non valido',
  dayDate: 'data del giorno non valida',
  mood: 'umore non valido',
  signals: 'segnali non validi',
  votes: 'elenco dei voti non valido',
  vote: 'voto non valido',
  settings: 'impostazioni non valide',
  setting: 'impostazione non valida',
  notes: 'note non valide',
  note: 'nota non valida',
  dates: 'elenco delle date non valido',
  date: 'data importante non valida',
  profile: 'la sua scheda non è valida',
  bookmarks: 'segnalibri non validi',
  quiz: 'risposte al quiz non valide',
};

/** Italiano: è il testo di partenza, e la sua forma vale per le altre lingue. */
export const it = {
  ...dates,

  /** Consigli del giorno. */
  tips: TIPS as readonly Tip[],
  /** Riga sotto il consiglio: il motivo, legato alla fase del ciclo. */
  phaseWhy: {
    mestruale: 'Nei giorni del ciclo lei ha meno energia e spesso qualche dolore.',
    follicolare: 'Dopo il ciclo la sua energia torna a salire.',
    ovulazione: 'Intorno all’ovulazione lei ha più energia e più desiderio.',
    luteale: 'Nella seconda metà del ciclo la sua energia cala a poco a poco.',
    premestruale: 'Nei giorni prima del ciclo lei è più stanca e più sensibile.',
  } as Record<Phase, string>,

  plants: {
    mestruale: 'Papavero',
    follicolare: 'Lunaria',
    ovulazione: 'Belladonna',
    luteale: 'Mandragora',
    premestruale: 'Aconito',
  } as Record<Phase, string>,
  /** Scheda della pianta. `fact`: un fatto in una frase. */
  plantNote: {
    mestruale: {
      latin: 'Papaver somniferum',
      fact: 'Dal papavero da oppio si ricavano da secoli calmanti e antidolorifici.',
    },
    follicolare: {
      latin: 'Lunaria annua',
      fact: 'La lunaria deve il nome ai frutti, dischi chiari che ricordano la luna.',
    },
    ovulazione: {
      latin: 'Atropa belladonna',
      fact: 'Nel Rinascimento il succo di belladonna si usava per dilatare le pupille.',
    },
    luteale: {
      latin: 'Mandragora officinarum',
      fact: 'La radice della mandragora ricorda una figura umana e in antichità si usava come sonnifero.',
    },
    premestruale: {
      latin: 'Aconitum napellus',
      fact: 'L’aconito fiorisce in montagna a fine estate ed è tra le piante più velenose d’Europa.',
    },
  } as Record<Phase, { latin: string; fact: string }>,
  /** «Capire la fase»: cosa succede nel corpo (`body`) e come starle vicino (`support`). */
  /** Al posto di motivo e scheda della fase, quando lei usa un contraccettivo ormonale. */
  hormonal: {
    title: 'Con un contraccettivo ormonale',
    why: 'La lettura segue gli umori che hai segnato.',
    body: [
      'I contraccettivi ormonali di solito bloccano l’ovulazione e tengono gli ormoni più stabili. Le fasi del ciclo naturale non valgono.',
      'Il termometro parte dal centro e si sposta con gli umori e i segnali che registri.',
    ],
    support: ['Segna l’umore anche nei giorni tranquilli.'],
  },
  /** Le schede complete, da leggere: schermate «Le fasi del ciclo» e fase. */
  guide: guideIt,
  explain: explainIt,
  phaseGuide: {
    mestruale: {
      title: 'Nei giorni del ciclo',
      body: [
        'Gli ormoni sono al livello più basso del mese e l’utero si contrae per eliminare il rivestimento. Da qui vengono crampi, stanchezza e a volte mal di testa.',
        'Nei primi due giorni il flusso è più abbondante e il fastidio di solito è maggiore.',
      ],
      support: [
        'Tieni in casa una borsa dell’acqua calda e le scorte che usa.',
        'Prendi tu le incombenze pratiche della giornata.',
        'Proponi serate tranquille e lascia a lei la scelta del programma.',
      ],
    },
    follicolare: {
      title: 'Dopo il ciclo',
      body: [
        'Gli estrogeni salgono di giorno in giorno. Con loro tornano l’energia, la voglia di uscire e il buonumore.',
        'È il periodo più adatto per programmare impegni e attività nuove.',
      ],
      support: [
        'Organizza un’uscita o un’attività da fare insieme.',
        'Proponi un posto o un piatto che non avete ancora provato.',
      ],
    },
    ovulazione: {
      title: 'Intorno all’ovulazione',
      body: [
        'Gli estrogeni raggiungono il picco. Il desiderio e la sicurezza di sé sono spesso al massimo del mese.',
        'Alcune donne avvertono una fitta leggera su un lato del basso ventre.',
      ],
      support: [
        'Dedicale tempo e attenzione.',
        'Organizza una serata fuori casa per voi due.',
      ],
    },
    luteale: {
      title: 'Nella seconda metà del ciclo',
      body: [
        'Dopo l’ovulazione cresce il progesterone, che ha un effetto calmante. L’energia scende a poco a poco e aumenta il bisogno di tranquillità.',
        'Può crescere anche la fame, soprattutto di dolci e carboidrati.',
      ],
      support: [
        'Preferisci i programmi in casa a quelli affollati.',
        'Cucina tu qualcosa di sostanzioso.',
      ],
    },
    premestruale: {
      title: 'Nei giorni prima del ciclo',
      body: [
        'Estrogeni e progesterone calano in fretta. Il calo può portare irritabilità, gonfiore, seno dolente e sonno disturbato.',
        'Stanchezza e sonno disturbato possono rendere più brusca una reazione.',
      ],
      support: [
        'Rimanda a dopo il ciclo le discussioni che possono aspettare.',
        'Prepara in anticipo le scorte per i giorni del ciclo.',
        'Offrile presenza e pazienza.',
      ],
    },
  } as Record<Phase, { title: string; body: string[]; support: string[] }>,

  mood,
  /** Solo per lo screen reader: a schermo il termometro è fatto di semi. */
  band: { 0: 'coccole', 1: 'tenerezza', 2: 'equilibrio', 3: 'calore', 4: 'piccante' } as Record<Band, string>,
  /** Etichetta del segnale nei chip. */
  signal: {
    dolori: 'Dolori',
    testa: 'Mal di testa',
    stanchezza: 'Stanchezza',
    sonno: 'Sonno agitato',
    gonfiore: 'Gonfiore',
    nausea: 'Nausea',
    schiena: 'Mal di schiena',
    seno: 'Seno dolente',
    acne: 'Acne',
    voglie: 'Voglie di cibo',
  } as Record<Signal, string>,

  /** Notifiche: una frase sola, senza titolo, mai il giorno o la fase. */
  notifications: {
    band: {
      0: [
        'Stasera coperta, tisana e la sua serie preferita.',
        'Oggi armati di più pazienza del solito.',
        'Stasera offrile un massaggio alle spalle.',
      ],
      1: [
        'Al rientro, un abbraccio lungo prima di ogni domanda.',
        'Proponile una passeggiata dopo cena.',
        'Scrivile un messaggio a metà pomeriggio.',
      ],
      2: [
        'Stasera una cena tranquilla, scelta insieme.',
        'Chiedile com’è andata la giornata e ascolta fino in fondo.',
        'Proponi un programma per il fine settimana.',
      ],
      3: [
        'Stasera nessuna fretta di dormire.',
        'Un complimento a voce bassa, quando non se lo aspetta.',
        'Stasera spegni il telefono presto.',
      ],
      4: [
        'Tieni libera la serata.',
        'Oggi l’iniziativa tocca a te.',
        'Stasera la cena può aspettare.',
      ],
    },
    arriving: ['Fai scorta di tisane e cioccolato fondente.', 'Controlla che in casa ci sia la borsa dell’acqua calda.'],
    arrivingWithSupplies: 'Nei prossimi giorni tieni in casa: {nota}.',
    lateFirst: 'Ciclo previsto ieri.',
    late: ['Il ciclo tarda ancora.'],
    dateSoon: 'Tra tre giorni: {nota}.',
    giftSoon: 'Tra due settimane {nota}: rivedi le idee regalo.',
    moonSoon: 'Tra tre giorni c’è la luna piena.',
    moonSoonWithNote: 'Tra tre giorni c’è la luna piena: {nota}.',
    discreet: 'Nuovo aggiornamento',
    joinLabels: (labels: string[]) => labels.join(' e '),
  } as NotificationLines,
  notificationActions: {
    started: 'È iniziato',
    notYet: 'Non ancora',
    mood: {
      serena: 'Serena',
      stanca: 'Stanca',
      nervosa: 'Nervosa',
      giu: 'Giù',
      affettuosa: 'Affettuosa',
      piccante: 'Piccante',
    } as Record<Mood, string>,
  },

  insight,
  library: libraryIt,
  quiz: quizIt,
  more: moreIt,
  decimal: (n: number) => decimal(n, ','),
  backupErrors,

  common: {
    days,
    close: 'Chiudi',
    cancel: 'Annulla',
    save: 'Salva',
    back: 'Indietro',
    saveFailed: 'Salvataggio non riuscito',
  },

  tabs: { index: 'Oggi', calendar: 'Calendario', her: 'Lei', settings: 'Impostazioni' } as Record<string, string>,

  onboarding: {
    question: 'Quando è iniziato l’ultimo ciclo?',
    pick: 'Scegli un giorno',
    started: (date: string) => `Iniziato ${date}`,
    unknown: 'Non ricordo',
  },

  lock: { prompt: 'Sblocca Lunaria', unlock: 'Sblocca' },

  today: {
    startedToday: 'Il ciclo è iniziato oggi',
    /** Il giorno del ciclo lo mostra il quadrante. `n`: giorni al prossimo ciclo, negativi se in ritardo. */
    nextCycle: (n: number, approximate: boolean) => {
      if (n > 1) return `Il prossimo ciclo tra ${approximate ? 'circa ' : ''}${days(n)}`;
      if (n === 1) return 'Il prossimo ciclo previsto domani';
      if (n === 0) return 'Il prossimo ciclo previsto oggi';
      return `Ciclo in ritardo di ${days(-n)}`;
    },
    explainPhase: 'Spiega questa fase',
    tipTitle: 'Il consiglio di oggi',
    tipQuestion: 'Ti è stato utile?',
    yes: 'Sì',
    no: 'No',
    tipUseful: 'Consiglio utile',
    tipNotUseful: 'Consiglio da non ripetere',
    doneQuestion: 'L’hai seguito?',
    done: 'Fatto',
    doneLabel: 'Consiglio seguito',
    giftsTitle: 'Idee regalo',
    outlookTitle: 'Prossimi giorni',
    cycle: 'Ciclo',
    intimacy: 'Rapporto',
    mood: 'Umore',
    cycleStart: 'È iniziato oggi',
    cycleUndoStart: 'Togli l’inizio di oggi',
    cycleEnd: 'È finito oggi',
    cycleEnded: 'Fine segnata oggi',
    otherDays: 'Per gli altri giorni usa il calendario.',
    dial: (day: number) => `Giorno ${day} del ciclo`,
    thermometer: (band: string) => `Termometro: ${band}`,
    outlook: (date: string, band: string) => `${date}: ${band}`,
    outlookCycle: ', ciclo previsto',
    outlookPlant: (plant: string) => `, inizia ${plant}`,
    plantsTitle: 'Le piante del ciclo',
  },

  moodSheet: {
    title: 'Com’è oggi?',
    intro: 'Una scelta, la puoi cambiare quando vuoi.',
    signals: 'Segnali',
  },

  calendar: {
    hint: 'Tieni premuto un giorno per segnare un rapporto',
    forecastHint: 'Tocca un giorno futuro per vedere la previsione',
    outing: 'Per un’uscita',
    thermometer: 'Termometro',
    periodChance: 'Probabilità del ciclo',
    confidence: 'Affidabilità',
    confidenceLevel: { high: 'alta', medium: 'media', low: 'bassa' },
    tooFar: 'Il giorno è troppo lontano per una previsione.',
    prevMonth: 'Mese precedente',
    nextMonth: 'Mese successivo',
    legendCycle: 'ciclo',
    legendPredicted: 'previsto',
    legendOvulation: 'ovulazione',
    legendIntimacy: 'rapporto',
    monthTitle: 'Il mese',
    cycleStart: 'Inizio del ciclo',
    nextCycle: 'Prossimo ciclo',
    about: (date: string) => `circa ${date}`,
    ovulation: 'Ovulazione',
    intimacies: 'Rapporti',
    topMood: 'Umore più frequente',
    closeDay: 'Chiudi il giorno',
    phase: 'Fase',
    predictedPlant: (plant: string) => `${plant}, prevista`,
    readPhase: 'Apre la scheda della fase',
    mood: 'Umore',
    signals: 'Segnali',
    intimacy: 'Rapporto',
    cycle: 'Ciclo',
    mark: 'Segna',
    marked: '✓ segnato',
    endsHere: 'Finisce qui',
    endedHere: '✓ finisce qui',
    startsHere: 'Inizia qui',
    startedHere: '✓ inizia qui',
  },

  her: {
    title: 'Lei',
    notes: 'Note su di lei',
    notesEmpty: 'Cibo, fiori, scorte e date importanti.',
    tips: 'Consigli tuoi',
    tipsNote: 'Quelli che scrivi tu e quelli che hai seguito.',
    gifts: 'Idee regalo',
    giftsNote: 'Le cose che lei ha nominato.',
    forecastError: 'Errore della previsione',
    history: 'Storico',
    dates: 'Date importanti',
    today: 'oggi',
    tomorrow: 'domani',
    inDays: (date: string, n: number) => `${date}, tra ${days(n)}`,
    noticed: 'Cosa ho notato',
    noticedEmpty: 'Le ricorrenze compaiono dopo tre cicli e qualche umore segnato.',
    stats: 'Statistiche',
    statsEmpty: 'Le statistiche compaiono quando inizia il secondo ciclo.',
    average: 'Durata media',
    spread: 'Variazione tipica',
    range: 'Più breve e più lungo',
    rangeValue: (min: number, max: number) => `${min} e ${max} giorni`,
    period: 'Mestruazione',
    onAverage: (n: number) => `in media ${days(n)}`,
    chart: (lengths: number[]) => `Durata degli ultimi ${lengths.length} cicli: ${lengths.join(', ')} giorni`,
    legendLength: 'durata del ciclo',
    legendPeriod: 'mestruazione',
    legendAverage: 'media',
  },

  history: {
    title: 'Storico',
    empty: 'Lo storico compare quando segni il primo ciclo.',
    list: 'Lista',
    year: 'Anno',
    prevYear: 'Anno precedente',
    nextYear: 'Anno successivo',
    period: 'Mestruazione',
    intimacies: 'Rapporti',
    topMood: 'Più spesso',
    ongoing: (day: number) => `in corso, giorno ${day}`,
    longer: 'Più lungo del solito',
    shorter: 'Più corto del solito',
    forecast: 'Rispetto alla previsione',
    /** `n`: giorni dopo (+) o prima (−) della data prevista. */
    forecastError: (n: number) => (n === 0 ? 'stesso giorno' : n > 0 ? `${days(n)} dopo` : `${days(-n)} prima`),
    monthSummary: (month: string, n: number) => `${month}: ${count(n, 'giorno di ciclo', 'giorni di ciclo')}`,
    moon: 'Luna',
    moonIntro: 'Un conteggio dei giorni in cui hai segnato un umore o un segnale.',
    /** I quarti della lunazione: la luna nuova e la piena stanno al centro del loro. */
    moonWhen: { nuova: 'Intorno alla luna nuova', crescente: 'Luna crescente', piena: 'Intorno alla luna piena', calante: 'Luna calante' } as Record<MoonPhase, string>,
    moonDays: (n: number) => count(n, 'giorno segnato', 'giorni segnati'),
    /** L'umore più frequente in un quarto: quante volte sul totale degli umori segnati. */
    moonShare: (mood: string, n: number, of: number) => `${mood}, ${n} su ${of}`,
    moonEmpty: 'Compare quando segni un umore o un segnale.',
  },

  notes: {
    title: 'Note su di lei',
    intro: 'I consigli e il promemoria prima del ciclo usano queste note. Restano su questo telefono.',
    fields: {
      food: { label: 'Cibo preferito', placeholder: 'per esempio, il sushi' },
      flowers: { label: 'Fiori', placeholder: 'per esempio, le peonie' },
      cheer: { label: 'Cose che la tirano su', placeholder: 'per esempio, una passeggiata al mare' },
      supplies: { label: 'Scorte per i giorni del ciclo', placeholder: 'per esempio, tisane e cioccolato fondente' },
    } as Record<NoteField, { label: string; placeholder: string }>,
    dates: 'Date importanti',
    remove: 'Togli',
    removeDate: (label: string) => `Togli ${label}`,
    dateLabelPlaceholder: 'il suo compleanno',
    dateLabel: 'Che cosa si festeggia',
    dayPlaceholder: 'gg/mm',
    day: 'Giorno e mese',
    // i caratteri invisibili tengono gg/mm sulla stessa riga
    dateError: 'Scrivi che cosa si festeggia e il giorno nella forma gg\u2060/\u2060mm.',
    addDate: 'Aggiungi la data',
  },

  tipsScreen: {
    title: 'Consigli tuoi',
    intro: 'Si aggiungono alla raccolta ed escono dal giorno dopo, quando il termometro è nella fascia che scegli.',
    placeholder: 'per esempio, portala a vedere il tramonto',
    input: 'Il tuo consiglio',
    band: 'Quando proporlo',
    add: 'Aggiungi',
    remove: 'Togli',
    removeTip: (text: string) => `Togli ${text}`,
    followed: 'Consigli seguiti',
    followedIntro: 'L’umore è quello del giorno dopo.',
    noMood: 'non segnato',
  },

  giftsScreen: {
    title: 'Idee regalo',
    intro: 'Ricompaiono in Oggi tre settimane prima di una data importante. Una notifica te le ricorda due settimane prima, senza nominarle.',
    placeholder: 'per esempio, un corso di ceramica',
    input: 'Idea regalo',
    add: 'Aggiungi',
    remove: 'Togli',
    removeGift: (text: string) => `Togli ${text}`,
    given: 'Regalato',
    givenLabel: (text: string) => `Regalato: ${text}`,
    added: (date: string) => `annotata ${withArticle(date)}`,
  },

  settings: {
    title: 'Impostazioni',
    notifications: 'Notifiche',
    notificationsNote: 'Al massimo tre a settimana.',
    hour: 'Orario',
    hourTitle: 'Orario delle notifiche',
    hourLabel: (h: number) => `Ore ${h}`,
    discreet: 'Versione discreta',
    discreetNote: 'Mostra solo «Nuovo aggiornamento».',
    daily: 'Notifica giornaliera',
    dailyNote: 'Una frase ogni giorno, oltre alle altre.',
    notifyCycle: 'Ciclo in arrivo e ritardo',
    notifyBand: 'Cambio del termometro',
    notifyDates: 'Date importanti e regali',
    notifyMoon: 'Luna piena',
    notifyMoonNote: 'Tre giorni prima.',
    forecast: 'Previsione',
    hormonal: 'Contraccettivo ormonale',
    hormonalNote: 'Toglie ovulazione e fasi: il termometro segue gli umori segnati.',
    test: 'Invia notifica di prova',
    phone: 'Telefono',
    language: 'Lingua',
    languageAuto: 'Automatica',
    languageAutoNote: 'Segue il fuso orario e la lingua del telefono.',
    widget: 'Aggiungi il widget alla Home',
    biometric: 'Sblocco con impronta',
    biometricNote: 'Chiede l’impronta all’apertura.',
    backup: 'Backup',
    backupIntro: 'I dati restano su questo telefono. Il backup è un file JSON da conservare dove preferisci.',
    export: 'Esporta',
    import: 'Importa',
    restore: 'Ripristina l’ultima copia',
    restoreNote: (date: string) => `Ogni settimana Lunaria salva una copia sul telefono. L’ultima è del ${date}.`,
    version: (version: string, updated: string | null) => `Lunaria ${version}${updated ? `, aggiornata il ${updated}` : ''}`,
    credits: 'Incisioni di Köhler, Witte e Sibthorp, di pubblico dominio. Codice con licenza MIT.',
    blockedTitle: 'Notifiche bloccate',
    blockedText: 'Attivale per Lunaria nelle impostazioni di Android.',
    noBiometricTitle: 'Impronta non disponibile',
    noBiometricText: 'Registra un’impronta nelle impostazioni di Android.',
    confirmBiometric: 'Conferma l’impronta',
    exportDialog: 'Salva il backup',
    exportFailed: 'Esportazione non riuscita',
    importTitle: 'Importare il backup?',
    importText: (cycles: number, days_: number) =>
      `Contiene ${count(cycles, 'ciclo', 'cicli')} e ${count(days_, 'giorno segnato', 'giorni segnati')}. I dati attuali verranno sostituiti.`,
    importInvalid: 'File non valido',
    restoreTitle: 'Ripristinare la copia automatica?',
    restoreText: (date: string, cycles: number, days_: number) =>
      `La copia del ${date} contiene ${count(cycles, 'ciclo', 'cicli')} e ${count(days_, 'giorno segnato', 'giorni segnati')}. I dati attuali verranno sostituiti.`,
    restoreAction: 'Ripristina',
    restoreInvalid: 'Copia non leggibile',
    testFailed: 'Notifica non inviata',
    permissionDenied: 'Permesso per le notifiche negato',
  },

  moon: {
    title: 'Luna',
    phase: { nuova: 'Luna nuova', crescente: 'Luna crescente', piena: 'Luna piena', calante: 'Luna calante' } as Record<MoonPhase, string>,
    /** Quanto manca alla prossima luna piena o nuova, da domani in poi. */
    upcoming: (kind: 'piena' | 'nuova', n: number) => `${kind === 'piena' ? 'Piena' : 'Nuova'} ${n === 1 ? 'domani' : `tra ${days(n)}`}`,
    lit: (percent: number) => `Illuminata al ${percent}%`,
    open: 'Apri la scheda della luna',
    noteTitle: 'La tua nota',
    traditionTitle: 'Secondo la tradizione',
    traditionNote: 'Sono usanze del calendario lunare contadino e la scienza non le conferma.',
    /** Usanze per fase. La prima riguarda i capelli e compare anche in Oggi. */
    tradition: {
      nuova: [
        'Capelli e piante si lasciano riposare.',
        'Si rimandano semine e travasi.',
      ],
      crescente: [
        'I capelli tagliati in questi giorni ricrescono in fretta.',
        'Si seminano gli ortaggi da foglia e da frutto.',
        'Si fanno gli innesti.',
      ],
      piena: [
        'Un taglio in questo giorno rende i capelli più folti.',
        'Si raccolgono le erbe aromatiche.',
        'Si evita di potare.',
      ],
      calante: [
        'Un taglio in questi giorni mantiene la forma più a lungo.',
        'Dopo la depilazione i peli ricrescono più lenti.',
        'Si potano le piante e si imbottiglia il vino.',
        'Si seminano patate, carote e cipolle.',
      ],
    } as Record<MoonPhase, readonly string[]>,
    notesRow: 'Note sulla luna',
    notesIntro: 'Scrivi che cosa succede in ciascuna fase. La nota compare nella scheda della luna.',
    notePlaceholder: 'Scrivi una nota',
    /** Coda della riga letta ad alta voce nei prossimi giorni. */
    outlook: (kind: 'piena' | 'nuova'): string => (kind === 'piena' ? ', luna piena' : ', luna nuova'),
  },

  widget: { empty: 'Segna l’inizio del ciclo per il consiglio del giorno.' },
};

/** Tutti i testi dell'app in una lingua. */
export type Strings = typeof it;
