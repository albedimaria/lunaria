import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SIGNALS, type Signal } from '../domain/types';
import { Icon, type IconName } from './Icon';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

export const SIGNAL_ICON: Record<Signal, IconName> = {
  dolori: 'cramp',
  testa: 'head',
  stanchezza: 'tired',
  sonno: 'sleep',
  gonfiore: 'bloat',
  nausea: 'nausea',
  schiena: 'back',
  seno: 'breast',
  acne: 'skin',
  voglie: 'craving',
};

interface Props {
  value: readonly Signal[];
  onToggle: (signal: Signal) => void;
  /** Solo il simbolo, su due righe da cinque che riempiono la larghezza. */
  compact?: boolean;
}

/** I segnali osservati nel giorno: simboli a filo, ocra quando segnati. Se ne possono segnare più d'uno. */
export function SignalChips({ value, onToggle, compact = false }: Props) {
  const t = useStrings();
  return (
    <View style={[styles.wrap, compact && styles.wrapCompact]}>
      {SIGNALS.map((s) => {
        const on = value.includes(s);
        return (
          <View key={s} style={compact ? styles.cell : null}>
            <Pressable
              onPress={() => onToggle(s)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              accessibilityLabel={t.signal[s]}
              testID={`signal-${s}`}
              style={({ pressed }) => [styles.chip, compact && styles.round, on && styles.on, pressed && styles.pressed]}
            >
              <Icon name={SIGNAL_ICON[s]} size={compact ? 19 : 17} color={on ? colors.ocra : colors.muto} />
              {compact ? null : <Text style={[styles.label, on && styles.labelOn]}>{t.signal[s]}</Text>}
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  wrapCompact: { gap: 0, rowGap: 8 },
  cell: { width: '20%', alignItems: 'center' },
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
  round: { width: 44, paddingHorizontal: 0 },
  on: { borderColor: colors.ocra },
  pressed: { backgroundColor: colors.divider },
  label: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.day },
  labelOn: { color: colors.ocra },
});
