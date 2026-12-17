import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppProvider';
import { CalendarView } from '../../src/ui/CalendarView';
import { colors } from '../../src/ui/theme';

export default function Calendar() {
  const { state, today, update } = useApp();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.ink }} edges={['top']}>
      <CalendarView state={state} today={today} update={update} />
    </SafeAreaView>
  );
}
