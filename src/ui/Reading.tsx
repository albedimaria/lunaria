import { Pressable, StyleSheet, Text, View } from 'react-native';
import { REVISED } from '../content/explain.it';
import { useStrings } from '../state/strings';
import { Icon, type IconName } from './Icon';
import { colors, fonts } from './theme';

/** Riga che porta a un'altra scheda. Sta dentro il margine della pagina, con il filetto sopra. */
export function LinkRow({ label, note, icon, testID, onPress }: { label: string; note?: string; icon?: IconName; testID: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" testID={testID} style={({ pressed }) => [styles.link, pressed && { opacity: 0.7 }]}>
      {icon ? (
        <View style={styles.icon}>
          <Icon name={icon} size={22} />
        </View>
      ) : null}
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        {note ? <Text style={styles.note}>{note}</Text> : null}
      </View>
      <Icon name="chevron" size={18} color={colors.muto} />
    </Pressable>
  );
}

/** Titoletto in ocra di un gruppo di righe, con una frase sotto se serve. */
export function GroupTitle({ title, note }: { title: string; note?: string }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle} accessibilityRole="header">
        {title}
      </Text>
      {note ? <Text style={styles.note}>{note}</Text> : null}
    </View>
  );
}

/** In fondo a una scheda: fonti, data di revisione e avvertenza. */
export function ReadingEnd({ sources, revised = REVISED }: { sources: readonly string[]; revised?: string }) {
  const t = useStrings();
  return (
    <View style={styles.end}>
      <Text style={styles.title} accessibilityRole="header">
        {t.guide.sourcesTitle}
      </Text>
      {sources.map((s) => (
        <Text key={s} style={styles.small}>
          {s}
        </Text>
      ))}
      <Text style={[styles.small, { marginTop: 14 }]}>{t.explain.revised(t.numericDate(revised))}</Text>
      <Text style={styles.small}>{t.guide.disclaimer}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.filo },
  icon: { width: 30, alignItems: 'center' },
  text: { flex: 1 },
  label: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 23, color: colors.osso },
  note: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto, marginTop: 2 },
  group: { marginTop: 32, marginBottom: 10 },
  groupTitle: { fontFamily: fonts.fellSC, fontSize: 19, lineHeight: 25, color: colors.ocra, letterSpacing: 0.6 },
  end: { marginTop: 28, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  title: { fontFamily: fonts.fellSC, fontSize: 17, letterSpacing: 0.6, color: colors.muto },
  small: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 6 },
});
