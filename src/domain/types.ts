import type { ISODate } from './date';
import type { LanguageSetting } from './language';
import type { MoonPhase } from './moon';

export type Mood = 'serena' | 'stanca' | 'nervosa' | 'giu' | 'affettuosa' | 'piccante';

export const MOODS: readonly Mood[] = ['serena', 'stanca', 'nervosa', 'giu', 'affettuosa', 'piccante'];

/** Segnali che Alberto vede da fuori o che lei gli racconta: non sintomi clinici. */
export type Signal = 'dolori' | 'testa' | 'stanchezza' | 'sonno' | 'gonfiore' | 'nausea' | 'schiena' | 'seno' | 'acne' | 'voglie';

export const SIGNALS: readonly Signal[] = ['dolori', 'testa', 'stanchezza', 'sonno', 'gonfiore', 'nausea', 'schiena', 'seno', 'acne', 'voglie'];

export type Phase = 'mestruale' | 'follicolare' | 'ovulazione' | 'luteale' | 'premestruale';

export const PHASES: readonly Phase[] = ['mestruale', 'follicolare', 'ovulazione', 'luteale', 'premestruale'];

/** Fascia del termometro: 0 = 🧸 coccole … 4 = 🔥 piccante. */
export type Band = 0 | 1 | 2 | 3 | 4;

export const BANDS: readonly Band[] = [0, 1, 2, 3, 4];

export interface Cycle {
  start: ISODate;
  /** Ultimo giorno di mestruazione, se noto. */
  end: ISODate | null;
}

export interface DayLog {
  date: ISODate;
  mood: Mood | null;
  intimacy: boolean;
  /** Segnali osservati quel giorno; assente o vuoto = nessuno. */
  signals?: Signal[];
}

export interface TipVote {
  tipId: string;
  date: ISODate;
  vote: 1 | -1;
}

export interface Settings {
  onboarded: boolean;
  notificationsEnabled: boolean;
  /** Ora locale delle notifiche, 0-23. */
  notificationHour: number;
  discreet: boolean;
  daily: boolean;
  biometric: boolean;
  language: LanguageSetting;
  /** Lei usa un contraccettivo ormonale: niente ovulazione né fasi, il termometro segue solo gli umori. */
  hormonal: boolean;
  /** Quali notifiche ricevere, quando sono accese. */
  notifyCycle: boolean;
  notifyBand: boolean;
  notifyDates: boolean;
  /** Tre giorni prima della luna piena. */
  notifyMoon: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  notificationsEnabled: true,
  notificationHour: 18,
  discreet: false,
  daily: false,
  biometric: false,
  language: 'auto',
  hormonal: false,
  notifyCycle: true,
  notifyBand: true,
  notifyDates: true,
  notifyMoon: true,
};

/** Una data che ritorna ogni anno, come un compleanno. */
export interface ImportantDate {
  label: string;
  /** Mese e giorno, `MM-DD`. */
  date: string;
}

/** Un consiglio scritto dall'utente. */
export interface CustomTip {
  id: string;
  text: string;
  band: Band;
  /** Entra nella raccolta dal giorno dopo: il consiglio di oggi non cambia mentre lo leggi. */
  added: ISODate;
}

/** Un'idea regalo annotata quando lei ne parla. */
export interface Gift {
  text: string;
  added: ISODate;
  /** Già regalata: resta in elenco, ma non viene più riproposta. */
  given: boolean;
}

/** Un consiglio seguito in un certo giorno. */
export interface TipDone {
  tipId: string;
  date: ISODate;
}

/** «La sua scheda»: domande a cui rispondere insieme. Una scelta tra compagnia e spazio, il resto a parole sue. */
export const PROFILE_FIELDS = ['comfort', 'avoid', 'pain', 'talk', 'signs'] as const;
export type ProfileField = (typeof PROFILE_FIELDS)[number];
export type Closeness = 'compagnia' | 'spazio' | 'dipende';
export const CLOSENESS: readonly Closeness[] = ['compagnia', 'spazio', 'dipende'];

export interface Profile extends Record<ProfileField, string> {
  /** Nei giorni difficili preferisce compagnia o spazio; null se non l'ha detto. */
  closeness: Closeness | null;
  /** Ultima modifica, per sapere quando riparlarne. */
  updated: ISODate | null;
}

export const EMPTY_PROFILE: Profile = { comfort: '', avoid: '', pain: '', talk: '', signs: '', closeness: null, updated: null };

/** Risposta al quiz di un giorno: la domanda e l'opzione scelta. */
export interface QuizAnswer {
  date: ISODate;
  questionId: string;
  /** Posizione dell'opzione nel catalogo, non sullo schermo. */
  choice: number;
}

/** Note su di lei: i consigli e il promemoria le usano quando ci sono. */
export interface Notes {
  /** Cibo preferito. */
  food: string;
  flowers: string;
  /** Cose che la tirano su. */
  cheer: string;
  /** Scorte da avere in casa per i giorni del ciclo. */
  supplies: string;
  dates: ImportantDate[];
  tips: CustomTip[];
  gifts: Gift[];
  /** Che cosa succede in ciascuna fase della luna, a parole sue. */
  moon: Record<MoonPhase, string>;
  profile: Profile;
}

export const NOTE_FIELDS = ['food', 'flowers', 'cheer', 'supplies'] as const;
export type NoteField = (typeof NOTE_FIELDS)[number];

export const EMPTY_MOON_NOTES: Record<MoonPhase, string> = { nuova: '', crescente: '', piena: '', calante: '' };

export const EMPTY_NOTES: Notes = { food: '', flowers: '', cheer: '', supplies: '', dates: [], tips: [], gifts: [], moon: EMPTY_MOON_NOTES, profile: EMPTY_PROFILE };

/** Tutto lo stato dell'app: è anche il formato del backup JSON. */
export interface AppState {
  cycles: Cycle[];
  days: DayLog[];
  votes: TipVote[];
  done: TipDone[];
  settings: Settings;
  notes: Notes;
  /** Articoli della biblioteca salvati, dal più recente. */
  bookmarks: string[];
  /** Una risposta al giorno. */
  quiz: QuizAnswer[];
}

export const EMPTY_STATE: AppState = {
  cycles: [],
  days: [],
  votes: [],
  done: [],
  settings: DEFAULT_SETTINGS,
  notes: EMPTY_NOTES,
  bookmarks: [],
  quiz: [],
};

export interface Tip {
  id: string;
  text: string;
  band: Band;
  /** Fasi in cui ha senso; assente = tutte. */
  phases?: Phase[];
  /** Solo il sabato e la domenica. */
  weekend?: boolean;
  /** Variante che usa una nota su di lei: `{nota}` prende il testo della nota. */
  withNote?: { field: NoteField; text: string };
}
