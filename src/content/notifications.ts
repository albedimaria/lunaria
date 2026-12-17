import type { NotificationLines } from '../domain/notifications';

/** Una frase sola, senza titolo, mai il giorno o la fase. */
export const NOTIFICATION_LINES: NotificationLines = {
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
  lateFirst: 'Ciclo previsto ieri.',
  late: ['Il ciclo tarda ancora.'],
  discreet: 'Nuovo aggiornamento',
};
