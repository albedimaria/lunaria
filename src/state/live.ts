import type { AppState } from '../domain/types';

type Update = (f: (s: AppState) => AppState) => Promise<void>;

let current: Update | null = null;

/**
 * L'app aperta, anche in sottofondo, tiene lo stato in memoria. Chi arriva da fuori (la notifica)
 * deve passare di lì: se scrivesse nel database, la modifica successiva dell'app la cancellerebbe.
 */
export function setLiveUpdate(update: Update | null): void {
  current = update;
}

export function liveUpdate(): Update | null {
  return current;
}
