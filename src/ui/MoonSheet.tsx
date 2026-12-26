import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { MoonSummary } from '../domain/moon';
import { Icon } from './Icon';
import { MoonGlyph } from './MoonGlyph';
import { Sheet } from './Sheet';
import { capitalize } from '../content/dates';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

/**
 * Scheda della luna: fase di oggi, date della prossima piena e della prossima nuova, la nota scritta
 * per questa fase e le usanze del calendario lunare. Si apre dal blocco «Luna» in Oggi.
 */
export function MoonSheet({ moon, note, visible, onClose }: { moon: MoonSummary; note: string; visible: boolean; onClose: () => void }) {
  const t = useStrings();
  const dates = [
    { label: t.moon.phase.piena, date: moon.nextFull },
    { label: t.moon.phase.nuova, date: moon.nextNew },
  ].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <Sheet visible={visible} onClose={onClose} testID="moon-sheet" scroll>
      <View style={styles.head}>
        <MoonGlyph lit={moon.lit} waxing={moon.waxing} size={72} />
        <View style={styles.names}>
          <Text style={styles.phase} accessibilityRole="header">
            {t.moon.phase[moon.phase]}
          </Text>
          <Text style={styles.lit}>{t.moon.lit(Math.round(moon.lit * 100))}</Text>
        </View>
      </View>

      <View style={styles.dates}>
        {dates.map((d) => (
          <View key={d.label} style={styles.row} accessible>
            <Text style={styles.rowLabel}>{d.label}</Text>
            <Text style={styles.rowValue}>{capitalize(t.longDate(d.date))}</Text>
          </View>
        ))}
      </View>

      {note ? (
        <>
          <Text style={styles.section}>{t.moon.noteTitle}</Text>
          <Text style={styles.note} testID="moon-note">
            {note}
          </Text>
        </>
      ) : null}

      <Text style={styles.title} accessibilityRole="header">
        {t.moon.traditionTitle}
      </Text>
      <Text style={styles.caveat}>{t.moon.traditionNote}</Text>
      <View style={styles.list}>
        {t.moon.tradition[moon.phase].map((line) => (
          <View key={line} style={styles.item}>
            <View style={styles.seed} />
            <Text style={styles.itemText}>{line}</Text>
          </View>
        ))}
      </View>

      <Pressable
        onPress={() => {
          onClose();
          router.push('/moon');
        }}
        accessibilityRole="button"
        testID="moon-notes-link"
        style={({ pressed }) => [styles.link, pressed && { opacity: 0.7 }]}
      >
        <Text style={styles.linkText}>{t.moon.notesRow}</Text>
        <Icon name="chevron" size={18} color={colors.muto} />
      </Pressable>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  names: { flex: 1 },
  phase: { fontFamily: fonts.fell, fontSize: 34, lineHeight: 40, color: colors.osso },
  lit: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto },
  dates: { marginTop: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44, paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.filo },
  rowLabel: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.muto },
  rowValue: { flex: 1, fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.osso, textAlign: 'right' },
  section: { fontFamily: fonts.fellSC, fontSize: 16, letterSpacing: 0.6, color: colors.muto, marginTop: 18, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.filo },
  note: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText, marginTop: 4 },
  title: { fontFamily: fonts.fell, fontSize: 26, lineHeight: 31, color: colors.osso, marginTop: 20, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  caveat: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 6 },
  list: { marginTop: 14, gap: 10 },
  item: { flexDirection: 'row', gap: 12 },
  // allineato alla prima riga del testo
  seed: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.ocra, marginTop: 8.5 },
  itemText: { flex: 1, fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.osso },
  link: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 52, marginTop: 20, borderTopWidth: 1, borderTopColor: colors.filo },
  linkText: { fontFamily: fonts.ui, fontSize: 17, color: colors.osso },
});
