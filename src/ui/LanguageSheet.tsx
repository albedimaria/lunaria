import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LANGUAGES, type Language, type LanguageSetting } from '../domain/language';
import { useStrings } from '../state/strings';
import { Sheet } from './Sheet';
import { colors, fonts } from './theme';

/** Ogni lingua col suo nome: si trova anche se l'app è in una lingua che non si legge. */
export const LANGUAGE_NAMES: Record<Language, string> = { it: 'Italiano', en: 'English', es: 'Español' };

interface Props {
  visible: boolean;
  value: LanguageSetting;
  onClose: () => void;
  onPick: (language: LanguageSetting) => void;
}

/** La lingua dell'app, in un tocco solo come l'ora delle notifiche. */
export function LanguageSheet({ visible, value, onClose, onPick }: Props) {
  const t = useStrings();
  const options: { value: LanguageSetting; label: string; note?: string }[] = [
    { value: 'auto', label: t.settings.languageAuto, note: t.settings.languageAutoNote },
    ...LANGUAGES.map((l) => ({ value: l, label: LANGUAGE_NAMES[l] })),
  ];
  return (
    <Sheet visible={visible} onClose={onClose} testID="language-sheet">
      <Text style={styles.title} accessibilityRole="header">
        {t.settings.language}
      </Text>
      <View style={styles.list} accessibilityRole="radiogroup">
        {options.map((o, i) => {
          const on = o.value === value;
          return (
            <Pressable
              key={o.value}
              onPress={() => onPick(o.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              accessibilityLabel={o.label}
              accessibilityHint={o.note}
              testID={`language-${o.value}`}
              style={({ pressed }) => [styles.row, i > 0 && styles.line, pressed && styles.pressed]}
            >
              <View style={styles.text}>
                <Text style={[styles.label, on && { color: colors.ocra }]}>{o.label}</Text>
                {o.note ? <Text style={styles.note}>{o.note}</Text> : null}
              </View>
              <View style={[styles.seed, on && styles.full]} />
            </Pressable>
          );
        })}
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.fell, fontSize: 26, color: colors.osso, marginTop: 4 },
  list: { marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56, paddingVertical: 12 },
  line: { borderTopWidth: 1, borderTopColor: colors.divider },
  pressed: { opacity: 0.7 },
  text: { flex: 1 },
  label: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.osso },
  note: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto, marginTop: 2 },
  seed: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.2, borderColor: colors.ocra },
  full: { backgroundColor: colors.ocra },
});
