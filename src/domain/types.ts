import type { ISODate } from './date';

export type Mood = 'serena' | 'stanca' | 'nervosa' | 'giu' | 'affettuosa' | 'piccante';

export const MOODS: readonly Mood[] = ['serena', 'stanca', 'nervosa', 'giu', 'affettuosa', 'piccante'];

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
}

export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  notificationsEnabled: true,
  notificationHour: 18,
  discreet: false,
  daily: false,
  biometric: false,
};

/** Tutto lo stato dell'app: è anche il formato del backup JSON. */
export interface AppState {
  cycles: Cycle[];
  days: DayLog[];
  votes: TipVote[];
  settings: Settings;
}

export const EMPTY_STATE: AppState = {
  cycles: [],
  days: [],
  votes: [],
  settings: DEFAULT_SETTINGS,
};

export interface Tip {
  id: string;
  text: string;
  band: Band;
  /** Fasi in cui ha senso; assente = tutte. */
  phases?: Phase[];
}
