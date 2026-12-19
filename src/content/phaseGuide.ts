import type { Phase } from '../domain/types';

export interface PhaseGuide {
  title: string;
  /** Cosa succede nel corpo, in paragrafi brevi. */
  body: string[];
  /** Come starle vicino. */
  support: string[];
}

/** «Capire la fase»: si apre toccando il nome della pianta in Oggi. */
export const PHASE_GUIDE: Record<Phase, PhaseGuide> = {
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
      'Gli estrogeni raggiungono il picco e per qualche giorno sale anche il testosterone. Il desiderio e la sicurezza di sé sono spesso al massimo del mese.',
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
      'Una reazione più brusca del solito dipende spesso da questo calo.',
    ],
    support: [
      'Rimanda a dopo il ciclo le discussioni che possono aspettare.',
      'Prepara in anticipo le scorte per i giorni del ciclo.',
      'Offrile presenza e pazienza.',
    ],
  },
};
