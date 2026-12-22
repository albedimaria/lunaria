import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { startCycle, updateSettings } from '../src/domain/actions';
import { monthGrid } from '../src/domain/calendar';
import { compareDates, monthOf, type ISODate } from '../src/domain/date';
import { EMPTY_STATE } from '../src/domain/types';
import { ensurePermission } from '../src/services/notifications';
import { useApp } from '../src/state/AppProvider';
import { CalendarGrid } from '../src/ui/CalendarGrid';
import { MonthNav } from '../src/ui/MonthNav';
import { Pill } from '../src/ui/Pill';
import { useStrings } from '../src/state/strings';
import { colors, fonts } from '../src/ui/theme';

/** Primo avvio: una domanda sola. */
export default function Onboarding() {
  const t = useStrings();
  const { today, update } = useApp();
  const [{ year, month }, setYm] = useState(monthOf(today));
  const [picked, setPicked] = useState<ISODate | null>(null);
  const cells = monthGrid(EMPTY_STATE, year, month, today);
  const current = monthOf(today);

  const finish = async (start: ISODate | null) => {
    await update((s) => {
      const withCycle = start ? startCycle(s, start) : s;
      return updateSettings(withCycle, { onboarded: true });
    });
    router.replace('/');
    ensurePermission().catch(() => {});
  };

  return (
    <SafeAreaView style={styles.wrap}>
      <Text style={styles.word}>Lunaria</Text>
      <Text style={styles.q}>{t.onboarding.question}</Text>
      <View style={styles.cal}>
        <MonthNav
          year={year}
          month={month}
          size={24}
          canNext={year * 12 + month < current.year * 12 + current.month}
          onChange={(y, m) => setYm({ year: y, month: m })}
        />
        <View style={{ height: 12 }} />
        <CalendarGrid
          cells={cells}
          selected={picked}
          onPress={setPicked}
          isDisabled={(d) => compareDates(d, today) > 0}
        />
      </View>
      <View style={styles.actions}>
        <Pressable
          testID="onboarding-confirm"
          accessibilityRole="button"
          disabled={!picked}
          onPress={() => picked && finish(picked)}
          style={[styles.primary, !picked && styles.primaryOff]}
        >
          <Text style={styles.primaryText}>{picked ? t.onboarding.started(t.longDate(picked)) : t.onboarding.pick}</Text>
        </Pressable>
        <Pill label={t.onboarding.unknown} testID="onboarding-unknown" onPress={() => finish(null)} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink, paddingHorizontal: 20 },
  word: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.8, marginTop: 12 },
  q: { fontFamily: fonts.fell, fontSize: 30, color: colors.osso, marginTop: 28, lineHeight: 36 },
  cal: { marginTop: 24 },
  actions: { marginTop: 'auto', gap: 10, paddingBottom: 20 },
  primary: { backgroundColor: colors.ocra, borderRadius: 24, paddingVertical: 14, alignItems: 'center' },
  primaryOff: { opacity: 0.35 },
  primaryText: { fontFamily: fonts.ui, fontSize: 16, color: colors.ink },
});
