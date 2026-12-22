import * as LocalAuthentication from 'expo-local-authentication';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../state/AppProvider';
import { Pill } from './Pill';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

const RELOCK_AFTER_MS = 60_000;

/** Con l'impronta attiva, chiede lo sblocco all'apertura e al ritorno dallo sfondo. */
export function LockGate({ children }: { children: ReactNode }) {
  const t = useStrings();
  const { state } = useApp();
  const enabled = state.settings.biometric;
  const [unlocked, setUnlocked] = useState(!enabled);

  const unlock = useCallback(async () => {
    const res = await LocalAuthentication.authenticateAsync({ promptMessage: t.lock.prompt, cancelLabel: t.common.cancel });
    if (res.success) setUnlocked(true);
  }, [t]);

  useEffect(() => {
    if (!enabled) {
      setUnlocked(true);
      return;
    }
    if (!unlocked) unlock();
    // Si richiude dopo un minuto in background (non per il selettore file o la condivisione).
    let since = 0;
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'background') since = Date.now();
      if (s === 'active' && since && Date.now() - since > RELOCK_AFTER_MS) setUnlocked(false);
    });
    return () => sub.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  if (!enabled || unlocked) return <>{children}</>;
  return (
    <View style={styles.wrap}>
      <Text style={styles.word}>Lunaria</Text>
      <Pill label={t.lock.unlock} onPress={unlock} style={{ marginTop: 24, paddingHorizontal: 32 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  word: { fontFamily: fonts.fellSC, fontSize: 28, color: colors.ocra, letterSpacing: 1 },
});
