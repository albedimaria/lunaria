import { Children, type ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Icon } from './Icon';
import { colors, fonts } from './theme';

/** Margine della pagina: le righe lo coprono, così il tocco si vede da bordo a bordo. */
export const MARGIN = 22;

/** Un gruppo di righe, separate da un filetto tranne l'ultima. */
export function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  const rows = Children.toArray(children);
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle} accessibilityRole="header">
        {title}
      </Text>
      {intro ? <Text style={styles.intro}>{intro}</Text> : null}
      {rows.map((row, i) => (
        <View key={i} style={i < rows.length - 1 && styles.line}>
          {row}
        </View>
      ))}
    </View>
  );
}

interface RowProps {
  label: string;
  note?: string;
  testID?: string;
}

/** Riga toccabile: apre una schermata (`chevron`), mostra un valore o esegue un'azione. */
export function Row({ label, note, noteLines, testID, value, chevron, onPress }: RowProps & { /** Taglia una nota lunga, per esempio un testo scritto da lui. */ noteLines?: number; value?: string; chevron?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}, ${value}` : label}
      accessibilityHint={note}
      testID={testID}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <RowText label={label} note={note} lines={noteLines} />
      {value ? <Text style={[styles.value, { color: colors.ocra }]}>{value}</Text> : null}
      {chevron ? <Icon name="chevron" size={18} color={colors.muto} /> : null}
    </Pressable>
  );
}

/** Interruttore: si tocca tutta la riga. */
export function ToggleRow({ label, note, testID, value, onChange }: RowProps & { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      accessibilityHint={note}
      testID={testID}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <RowText label={label} note={note} />
      <View pointerEvents="none" importantForAccessibility="no-hide-descendants">
        <Switch value={value} trackColor={{ false: colors.filo, true: '#6B5420' }} thumbColor={value ? colors.ocra : colors.muto} />
      </View>
    </Pressable>
  );
}

/** Riga di sola lettura: cosa a sinistra, quanto a destra. */
export function ValueRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.row, styles.compact]} accessible>
      <Text style={styles.key}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

function RowText({ label, note, lines }: { label: string; note?: string; lines?: number }) {
  return (
    <View style={styles.rowText}>
      <Text style={styles.rowLabel}>{label}</Text>
      {note ? (
        <Text style={styles.note} numberOfLines={lines}>
          {note}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 34 },
  sectionTitle: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginBottom: 4, paddingHorizontal: MARGIN },
  intro: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 22, color: colors.muto, paddingHorizontal: MARGIN, marginTop: 2, marginBottom: 4 },
  line: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56, paddingVertical: 12, paddingHorizontal: MARGIN },
  compact: { minHeight: 48, paddingVertical: 10 },
  pressed: { backgroundColor: colors.notte },
  rowText: { flex: 1 },
  rowLabel: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.osso },
  note: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto, marginTop: 2 },
  // l'etichetta tiene il suo posto: se manca spazio va a capo il valore, non le parole a metà
  key: { flexShrink: 0, maxWidth: '60%', fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.muto },
  value: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.osso, textAlign: 'right', flex: 1 },
});
