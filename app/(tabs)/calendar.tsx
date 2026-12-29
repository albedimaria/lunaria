import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { isISODate } from '../../src/domain/date';
import { useApp } from '../../src/state/AppProvider';
import { CalendarView } from '../../src/ui/CalendarView';
import { colors } from '../../src/ui/theme';

export default function Calendar() {
  const { state, today, update } = useApp();
  // da Oggi si arriva con il giorno da aprire; `at` cambia a ogni tocco, anche sullo stesso giorno
  const { day, at } = useLocalSearchParams<{ day?: string; at?: string }>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.ink }} edges={['top']}>
      <CalendarView
        state={state}
        today={today}
        update={update}
        open={isISODate(day) ? { day, at: at ?? '' } : undefined}
        onOpenPhase={(phase) => router.push({ pathname: '/phase', params: { phase } })}
      />
    </SafeAreaView>
  );
}
