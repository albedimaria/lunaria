import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState as RNAppState } from 'react-native';
import { localISODate, type ISODate } from '../domain/date';
import { EMPTY_STATE, type AppState } from '../domain/types';
import { openDb } from '../db/expo';
import { loadState, saveState } from '../db/repository';
import { afterChange } from '../services/sync';

interface Ctx {
  ready: boolean;
  state: AppState;
  today: ISODate;
  /** Applica un riduttore puro, salva e aggiorna notifiche e widget. */
  update: (f: (s: AppState) => AppState) => Promise<void>;
  /** Sostituisce tutto lo stato (import del backup). */
  replace: (s: AppState) => Promise<void>;
}

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY_STATE);
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(localISODate());
  const ref = useRef(state);
  ref.current = state;

  useEffect(() => {
    let alive = true;
    (async () => {
      const db = await openDb();
      const loaded = await loadState(db);
      if (!alive) return;
      setState(loaded);
      setReady(true);
      afterChange(loaded, localISODate());
    })();
    return () => {
      alive = false;
    };
  }, []);

  // A mezzanotte o al ritorno in primo piano il giorno può essere cambiato.
  useEffect(() => {
    const sub = RNAppState.addEventListener('change', (s) => {
      if (s !== 'active') return;
      const now = localISODate();
      setToday((prev) => {
        if (prev !== now) afterChange(ref.current, now);
        return now;
      });
    });
    return () => sub.remove();
  }, []);

  const commit = useCallback(async (next: AppState) => {
    ref.current = next;
    setState(next);
    const db = await openDb();
    await saveState(db, next);
    afterChange(next, localISODate());
  }, []);

  const update = useCallback((f: (s: AppState) => AppState) => commit(f(ref.current)), [commit]);

  const value = useMemo(() => ({ ready, state, today, update, replace: commit }), [ready, state, today, update, commit]);
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp(): Ctx {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp fuori da AppProvider');
  return ctx;
}
