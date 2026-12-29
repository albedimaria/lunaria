import type { RangeKind } from '../domain/ranges';
import type { Closeness, ProfileField } from '../domain/types';
import type { GuideSection } from './guide.it';

const giorni = (n: number) => (n === 1 ? '1 giorno' : `${n} giorni`);

/** «Dal 5 marzo», «dall’8 marzo». */
const elide = (date: string) => (/^(8|11) /.test(date) ? `ll’${date}` : `l ${date}`);

/** Testi di quiz, scheda, resoconto, consigli riusciti, consenso e cancellazione. */
export const moreIt = {
  quiz: {
    title: 'La domanda di oggi',
    right: 'Risposta giusta',
    /** Dopo una risposta sbagliata, senza giudizi. */
    wrong: 'La risposta è un’altra',
    rightOption: 'giusta',
    yourOption: 'la tua risposta',
    read: (article: string): string => `Leggi: ${article}`,
  },

  her: {
    groupKnow: 'Capire',
    groupHer: 'Di lei',
    groupYou: 'Per lei',
    groupCycles: 'I suoi cicli',
  },

  profile: {
    title: 'La sua scheda',
    note: 'Che cosa la conforta, che cosa evitare, compagnia o spazio.',
    intro: 'Da compilare insieme, in un momento tranquillo. Le parole migliori sono le sue. Resta su questo telefono.',
    closeness: 'Nei giorni difficili preferisce',
    closenessOptions: { compagnia: 'Compagnia', spazio: 'Spazio', dipende: 'Dipende dal giorno' } as Record<Closeness, string>,
    fields: {
      comfort: { label: 'Che cosa la conforta', placeholder: 'per esempio, una coperta e una serie da vedere insieme' },
      avoid: { label: 'Che cosa evitare', placeholder: 'per esempio, proporre soluzioni quando vuole solo sfogarsi' },
      pain: { label: 'Che cosa la aiuta quando ha dolore', placeholder: 'per esempio, la borsa dell’acqua calda' },
      signs: { label: 'Come si capisce che è una giornata pesante', placeholder: 'per esempio, risponde con poche parole' },
      talk: { label: 'Come preferisce parlarne', placeholder: 'per esempio, la sera, senza telefoni' },
    } as Record<ProfileField, { label: string; placeholder: string }>,
    updated: (date: string): string => `Aggiornata il ${date}. Le preferenze cambiano: riguardatela ogni tanto.`,
    inDay: 'Dalla sua scheda',
    howToTalk: 'Come parlarne',
  },

  report: {
    title: 'Resoconto del ciclo',
    row: 'Resoconto dell’ultimo ciclo',
    ready: 'Un ciclo si è chiuso',
    readyText: (length: number): string => `È durato ${giorni(length)}. Guarda umori, segnali e confronto con i precedenti.`,
    range: (from: string, to: string): string => `Da${elide(from)} a${elide(to)}`,
    empty: 'Il primo resoconto compare quando inizia il ciclo successivo.',
    length: 'Durata',
    period: 'Mestruazione',
    periodUnknown: 'fine non segnata',
    /** `n`: giorni in più (+) o in meno (−) rispetto alla media dei precedenti. */
    lengthDiff: (n: number, cycles: number): string => {
      const of = cycles === 1 ? 'il ciclo precedente' : `la media dei ${cycles} cicli precedenti`;
      if (n === 0) return `Come ${of}.`;
      const than = cycles === 1 ? 'del ciclo precedente' : `della media dei ${cycles} cicli precedenti`;
      return `${giorni(Math.abs(n))} in ${n > 0 ? 'più' : 'meno'} ${than}.`;
    },
    first: 'È il primo ciclo completo. Il confronto parte dal prossimo.',
    moods: 'Umori',
    noMoods: 'Nessun umore segnato in questo ciclo.',
    signals: 'Segnali',
    noSignals: 'Nessun segnale segnato in questo ciclo.',
    times: (n: number): string => giorni(n),
    /** Media con un decimale, già scritta nella lingua giusta. */
    usual: (average: string): string => `di solito ${average}`,
    missing: (signals: string): string => `Presenti nei cicli precedenti e assenti in questo: ${signals}.`,
    counts: 'I conteggi dipendono da quanto hai segnato. Un ciclo con pochi appunti sembra più tranquillo di com’è stato.',
    forecast: 'Previsione',
    older: 'Ciclo precedente',
    newer: 'Ciclo successivo',
    open: 'Apre il resoconto',
  },

  ranges: {
    title: 'Fuori dagli intervalli abituali',
    /** Nel resoconto di un ciclo. */
    one: {
      short: 'Questo ciclo è durato meno di 21 giorni.',
      long: 'Questo ciclo è durato più di 35 giorni.',
      period: 'La mestruazione è durata più di 7 giorni.',
    } as Record<RangeKind, string>,
    /** In Lei, sugli ultimi cicli. */
    many: (kind: RangeKind, count: number, of: number): string => {
      const what = kind === 'short' ? 'più brevi di 21 giorni' : kind === 'long' ? 'più lunghi di 35 giorni' : 'con una mestruazione oltre i 7 giorni';
      return `Cicli ${what}: ${count} su ${of}.`;
    },
    why: {
      short: 'Un ciclo breve ogni tanto è comune. Se si ripete, un medico può cercarne il motivo.',
      long: 'Stress, viaggi, malattie e cambi di peso possono allungare un ciclo. Controlla anche che non manchi un inizio non segnato. Se si ripete, conviene parlarne con un medico.',
      period: 'Se succede spesso o il flusso è abbondante, un medico può valutare le cause e controllare il ferro.',
    } as Record<RangeKind, string>,
    note: 'Gli intervalli sono quelli indicati dal servizio sanitario inglese. Uscirne non è una diagnosi.',
    read: 'Che cosa è normale e che cosa no',
  },

  worked: {
    title: 'Che cosa ha funzionato',
    note: 'I consigli seguiti che sono andati bene, fase per fase.',
    intro: 'Un consiglio compare qui se lo hai segnato come utile o se il giorno dopo hai segnato un buon umore. È un conteggio e non dimostra una causa.',
    empty: 'Segna «Fatto» sotto il consiglio di Oggi e l’umore del giorno dopo. I consigli riusciti compariranno qui.',
    times: (good: number, times: number): string => (times === 1 ? 'andato bene, seguito una volta' : `andato bene ${good} su ${times}`),
    otherDays: 'Fuori dalla mestruazione',
  },

  consent: {
    title: 'Parlane con lei',
    row: 'Consenso e riservatezza',
    lead: 'Lunaria raccoglie informazioni che riguardano un’altra persona. Il modo migliore per cominciare è dirglielo.',
    sections: [
      {
        title: 'Prima di iniziare',
        text: [
          'Spiegale che cosa segni e perché: capire meglio le sue giornate ed esserle vicino. Mostrale l’app, se vuole vederla.',
          'Se preferisce che tu non la usi, rispetta la sua scelta.',
        ],
      },
      {
        title: 'Che cosa le appartiene',
        text: [
          'Decide lei che cosa condividere e può cambiare idea in qualunque momento. Le previsioni non sostituiscono le sue parole e non servono a contestarle.',
        ],
      },
      {
        title: 'Dove stanno i dati',
        text: [
          'Restano su questo telefono. L’app non li invia a nessuno.',
          'Puoi proteggerli con l’impronta e cancellarli tutti dalle Impostazioni.',
        ],
      },
    ] as readonly GuideSection[],
    start: 'Ho letto, continua',
  },

  erase: {
    section: 'Dati e riservatezza',
    label: 'Cancella tutti i dati',
    note: 'Cicli, umori, note, scheda e copie automatiche.',
    title: 'Cancellare tutti i dati?',
    text: 'Lunaria torna al primo avvio. Vengono cancellati cicli, umori, segnali, note, la sua scheda, segnalibri, risposte al quiz, notifiche programmate e copie automatiche. Restano la lingua, il blocco con l’impronta e i backup che hai salvato fuori dall’app. L’operazione non si può annullare.',
    action: 'Cancella tutto',
    failedTitle: 'Cancellazione incompleta',
    failed: 'I dati dell’app sono stati cancellati. Qualche copia automatica potrebbe essere rimasta. Tocca «Cancella tutto» per riprovare, oppure svuota i dati di Lunaria dalle impostazioni di Android.',
  },
};

export type MoreStrings = typeof moreIt;
