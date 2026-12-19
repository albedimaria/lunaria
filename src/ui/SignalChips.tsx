import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SIGNAL_LABEL } from '../content/signals';
import { SIGNALS, type Signal } from '../domain/types';
import { Icon, type IconName } from './Icon';
import { capitalize } from './labels';
import { colors, fonts } from './theme';

const SIGNAL_ICON: Record<Signal, IconName> = {
  dolori: 'cramp',
  testa: 'head',
  stanchezza: 'tired',
  sonno: 'sleep',
  gonfiore: 'bloat',
};

interface Props {
  value: readonly Signal[];
  onToggle: (signal: Signal) => void;
  /** Solo il simbolo, per stare su una riga accanto a un'etichetta. */
  compact?: boolean;
}

/** I segnali osservati nel giorno: simboli a filo, ocra quando segnati. Se ne possono segnare più d'uno. */
export function SignalChips({ value, onToggle, compact = false }: Props) {
  return (
    <View style={[styles.wrap, compact && styles.wrapCompact]}>
      {SIGNALS.map((s) => {
        const on = value.includes(s);
        return (
          <Pressable
            key={s}
            onPress={() => onToggle(s)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            accessibilityLabel={capitalize(SIGNAL_LABEL[s])}
            testID={`signal-${s}`}
            style={({ pressed }) => [styles.chip, compact && styles.round, on && styles.on, pressed && styles.pressed]}
          >
            <Icon name={SIGNAL_ICON[s]} size={compact ? 19 : 17} color={on ? colors.ocra : colors.muto} />
            {compact ? null : <Text style={[styles.label, on && styles.labelOn]}>{SIGNAL_LABEL[s]}</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  // su una riga sola: negli schermi stretti i simboli si stringono invece di uscire dal foglio
  wrapCompact: { flex: 1, flexWrap: 'nowrap', gap: 6, justifyContent: 'flex-end' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    minHeight: 44,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 22,
  },
  round: { flex: 1, maxWidth: 44, minWidth: 0, paddingHorizontal: 0 },
  on: { borderColor: colors.ocra },
  pressed: { backgroundColor: colors.divider },
  label: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.day },
  labelOn: { color: colors.ocra },
});
