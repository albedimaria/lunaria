import { Pressable, StyleSheet, Text, View } from 'react-native';
import { REVISED } from '../content/explain.it';
import { useStrings } from '../state/strings';
import { Icon, type IconName } from './Icon';
import { colors, fonts } from './theme';

/** Riga che porta a un'altra scheda. Sta dentro il margine della pagina, con il filetto sopra. */
export function LinkRow({ label, icon, testID, onPress }: { label: string; icon?: IconName; testID: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" testID={testID} style={({ pressed }) => [styles.link, pressed && { opacity: 0.7 }]}>
      {icon ? (
        <View style={styles.icon}>
          <Icon name={icon} size={22} />
        </View>
      ) : null}
      <Text style={styles.label}>{label}</Text>
      <Icon name="chevron" size={18} color={colors.muto} />
    </Pressable>
  );
}

/** In fondo a una scheda: fonti, data di revisione e avvertenza. */
export function ReadingEnd({ sources }: { sources: readonly string[] }) {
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
      <Text style={[styles.small, { marginTop: 14 }]}>{t.explain.revised(t.numericDate(REVISED))}</Text>
      <Text style={styles.small}>{t.guide.disclaimer}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.filo },
  icon: { width: 30, alignItems: 'center' },
  label: { flex: 1, fontFamily: fonts.ui, fontSize: 17, lineHeight: 23, color: colors.osso },
  end: { marginTop: 28, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  title: { fontFamily: fonts.fellSC, fontSize: 17, letterSpacing: 0.6, color: colors.muto },
  small: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 6 },
});
