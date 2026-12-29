import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Alert, AppState as RNAppState } from 'react-native';
import { currentLanguage, STRINGS } from '../content';
import { localISODate, type ISODate } from '../domain/date';
import { EMPTY_STATE, type AppState } from '../domain/types';
import { openDb } from '../db/expo';
import { loadState, saveState } from '../db/repository';
import { afterChange } from '../services/sync';
import { setLiveUpdate } from './live';
import { StringsContext } from './strings';

interface Ctx {
  ready: boolean;
  state: AppState;
  today: ISODate;
  /** Applica un riduttore puro, salva e aggiorna notifiche e widget. */
  update: (f: (s: AppState) => AppState) => Promise<void>;
  /** Sostituisce tutto lo stato (import del backup, cancellazione). Falso se il salvataggio non riesce. */
  replace: (s: AppState) => Promise<boolean>;
}

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY_STATE);
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(localISODate());
  /** Cambia quando il telefono passa a un altro fuso o a un'altra lingua: fa ricalcolare quella automatica. */
  const [, setAutoLanguage] = useState(() => currentLanguage('auto'));
  const ref = useRef(state);
  ref.current = state;
  const strings = STRINGS[currentLanguage(state.settings.language)];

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

  // A mezzanotte, con l'app aperta, passa al giorno nuovo.
  useEffect(() => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
    const t = setTimeout(() => {
      const d = localISODate();
      setToday(d);
      afterChange(ref.current, d);
    }, midnight.getTime() - now.getTime());
    return () => clearTimeout(t);
  }, [today]);

  // Al ritorno in primo piano possono essere cambiati il giorno e il fuso, e con il fuso la lingua.
  const seen = useRef({ today, language: currentLanguage('auto') });
  seen.current.today = today;
  useEffect(() => {
    const sub = RNAppState.addEventListener('change', (s) => {
      if (s !== 'active') return;
      const now = localISODate();
      const language = currentLanguage('auto');
      if (seen.current.today === now && seen.current.language === language) return;
      seen.current = { today: now, language };
      setToday(now);
      setAutoLanguage(language);
      afterChange(ref.current, now);
    });
    return () => sub.remove();
  }, []);

  const commit = useCallback(async (next: AppState) => {
    const prev = ref.current;
    ref.current = next;
    setState(next);
    try {
      await saveState(await openDb(), next);
    } catch (e) {
      // si torna indietro solo se nel frattempo non è arrivata un'altra modifica
      if (ref.current === next) {
        ref.current = prev;
        setState(prev);
      }
      Alert.alert(STRINGS[currentLanguage(prev.settings.language)].common.saveFailed, String(e instanceof Error ? e.message : e));
      return false;
    }
    afterChange(next, localISODate());
    return true;
  }, []);

  const update = useCallback(async (f: (s: AppState) => AppState) => void (await commit(f(ref.current))), [commit]);

  // da quando lo stato è caricato, le azioni delle notifiche passano di qui (vedi live.ts)
  useEffect(() => {
    if (!ready) return;
    setLiveUpdate(update);
    return () => setLiveUpdate(null);
  }, [ready, update]);

  const value = useMemo(() => ({ ready, state, today, update, replace: commit }), [ready, state, today, update, commit]);
  return (
    <AppCtx.Provider value={value}>
      <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>
    </AppCtx.Provider>
  );
}

export function useApp(): Ctx {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp fuori da AppProvider');
  return ctx;
}
