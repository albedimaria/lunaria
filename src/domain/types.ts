import type { ISODate } from './date';
import type { LanguageSetting } from './language';

export type Mood = 'serena' | 'stanca' | 'nervosa' | 'giu' | 'affettuosa' | 'piccante';

export const MOODS: readonly Mood[] = ['serena', 'stanca', 'nervosa', 'giu', 'affettuosa', 'piccante'];

/** Segnali che Alberto vede da fuori: non sintomi clinici. */
export type Signal = 'dolori' | 'testa' | 'stanchezza' | 'sonno' | 'gonfiore';

export const SIGNALS: readonly Signal[] = ['dolori', 'testa', 'stanchezza', 'sonno', 'gonfiore'];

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
}

export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  notificationsEnabled: true,
  notificationHour: 18,
  discreet: false,
  daily: false,
  biometric: false,
  language: 'auto',
};

/** Una data che ritorna ogni anno, come un compleanno. */
export interface ImportantDate {
  label: string;
  /** Mese e giorno, `MM-DD`. */
  date: string;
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
}

export const NOTE_FIELDS = ['food', 'flowers', 'cheer', 'supplies'] as const;
export type NoteField = (typeof NOTE_FIELDS)[number];

export const EMPTY_NOTES: Notes = { food: '', flowers: '', cheer: '', supplies: '', dates: [] };

/** Tutto lo stato dell'app: è anche il formato del backup JSON. */
export interface AppState {
  cycles: Cycle[];
  days: DayLog[];
  votes: TipVote[];
  settings: Settings;
  notes: Notes;
}

export const EMPTY_STATE: AppState = {
  cycles: [],
  days: [],
  votes: [],
  settings: DEFAULT_SETTINGS,
  notes: EMPTY_NOTES,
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
