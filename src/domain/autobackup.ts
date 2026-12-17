import { diffDays, isISODate, type ISODate } from './date';

/** Copie automatiche: una a settimana, tenute le ultime quattro. */
export const AUTO_PREFIX = 'lunaria-auto-';
export const AUTO_EVERY_DAYS = 7;
export const AUTO_KEEP = 4;

export function autoBackupName(date: ISODate): string {
  return `${AUTO_PREFIX}${date}.json`;
}

/** Data di una copia automatica dal nome del file; null per gli altri file. */
export function autoBackupDate(name: string): ISODate | null {
  if (!name.startsWith(AUTO_PREFIX) || !name.endsWith('.json')) return null;
  const date = name.slice(AUTO_PREFIX.length, -'.json'.length);
  return isISODate(date) ? date : null;
}

/** Date delle copie presenti, dalla più recente. */
export function autoBackupDates(names: readonly string[]): ISODate[] {
  return names
    .map(autoBackupDate)
    .filter((d): d is ISODate => d !== null)
    .sort()
    .reverse();
}

/** Serve una copia nuova se non ce n'è nessuna o l'ultima ha almeno una settimana. */
export function isBackupDue(names: readonly string[], today: ISODate, every = AUTO_EVERY_DAYS): boolean {
  const [latest] = autoBackupDates(names);
  return !latest || diffDays(latest, today) >= every;
}

/** Nomi delle copie da cancellare: tutte tranne le `keep` più recenti. */
export function backupsToPrune(names: readonly string[], keep = AUTO_KEEP): string[] {
  return autoBackupDates(names)
    .slice(keep)
    .map(autoBackupName);
}
