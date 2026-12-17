import type { NotificationLines } from '../domain/notifications';

/** Una frase sola, senza titolo, mai il giorno o la fase. */
export const NOTIFICATION_LINES: NotificationLines = {
  band: {
    0: [
      'Stasera coperta, tisana e la sua serie preferita.',
      'Oggi serve più pazienza del solito.',
      'Stasera un massaggio alle spalle vale più di un regalo.',
    ],
    1: [
      'Al rientro, un abbraccio lungo prima di ogni domanda.',
      'Una passeggiata dopo cena le farà piacere.',
      'Oggi basta poco: un messaggio a metà pomeriggio.',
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
