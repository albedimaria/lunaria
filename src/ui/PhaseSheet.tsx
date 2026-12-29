import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PHASES, type Phase } from '../domain/types';
import { PLANT_PLATE, PLANT_PLATE_SMALL } from './plants';
import { Icon } from './Icon';
import { Sheet } from './Sheet';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

const PLATE_HEIGHT = 132;
const ROW_PLATE = 34;

/**
 * Scheda della pianta: che pianta è, quali giorni segna fra le cinque del ciclo,
 * che cosa succede in questi giorni e che cosa aiuta. Si apre dalla tavola o dal nome in Oggi.
 */
export function PhaseSheet({ phase, hormonal, visible, onClose }: { phase: Phase; hormonal: boolean; visible: boolean; onClose: () => void }) {
  const t = useStrings();
  // con un contraccettivo ormonale le cinque fasi non valgono: resta solo la mestruazione
  const guide = hormonal && phase !== 'mestruale' ? t.hormonal : t.phaseGuide[phase];
  const note = t.plantNote[phase];
  const natural = !hormonal || phase === 'mestruale';
  const open = (p: Phase) => {
    onClose();
    router.push({ pathname: '/phase', params: { phase: p } });
  };
  return (
    <Sheet visible={visible} onClose={onClose} testID="phase-sheet" scroll>
      <View style={styles.head}>
        <Image
          source={PLANT_PLATE[phase].source}
          style={{ height: PLATE_HEIGHT, width: PLATE_HEIGHT * PLANT_PLATE[phase].ratio }}
          contentFit="contain"
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
        <View style={styles.names}>
          <Text style={styles.plant} accessibilityRole="header">
            {t.plants[phase]}
          </Text>
          {natural ? <Text style={styles.phase}>{t.guide.phases[phase].name}</Text> : null}
          <Text style={styles.latin}>{note.latin}</Text>
        </View>
      </View>
      <Text style={styles.fact}>{note.fact}</Text>

      <Pressable
        onPress={() => {
          if (natural) return open(phase);
          onClose();
          router.push('/cycle');
        }}
        accessibilityRole="button"
        testID="phase-read-all"
        style={({ pressed }) => [styles.link, hormonal && { borderBottomWidth: 0 }, pressed && { opacity: 0.7 }]}
      >
        <Text style={styles.linkText}>{natural ? t.guide.readAll(t.guide.phases[phase].name) : t.guide.title}</Text>
        <Icon name="chevron" size={18} color={colors.ocra} />
      </Pressable>

      {hormonal ? null : <Text style={styles.section}>{t.today.plantsTitle}</Text>}
      {(hormonal ? [] : PHASES).map((p) => {
        const on = p === phase;
        return (
          <Pressable
            key={p}
            onPress={() => open(p)}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
            accessibilityRole="button"
            accessibilityLabel={`${t.plants[p]}, ${t.guide.phases[p].name}`}
            accessibilityState={{ selected: on }}
          >
            <View style={styles.rowPlate}>
              <Image
                source={PLANT_PLATE_SMALL[p]}
                style={{ height: ROW_PLATE, width: ROW_PLATE * PLANT_PLATE[p].ratio, opacity: on ? 1 : 0.55 }}
                contentFit="contain"
              />
            </View>
            <Text style={[styles.rowName, on && { color: colors.ocra }]}>{t.plants[p]}</Text>
            <Text style={[styles.rowDays, on && { color: colors.ocra }]}>{t.guide.phases[p].short}</Text>
            <Icon name="chevron" size={14} color={colors.muto} />
          </Pressable>
        );
      })}

      <Text style={styles.title} accessibilityRole="header">
        {guide.title}
      </Text>
      {guide.body.map((p, i) => (
        <Text key={i} style={styles.body}>
          {p}
        </Text>
      ))}
      {guide.support.length ? (
        <View style={styles.support}>
          {guide.support.map((s, i) => (
            <View key={i} style={styles.item}>
              <View style={styles.seed} />
              <Text style={styles.itemText}>{s}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-end', gap: 16 },
  names: { flex: 1, paddingBottom: 6 },
  plant: { fontFamily: fonts.fell, fontSize: 34, lineHeight: 40, color: colors.osso },
  phase: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.ocra },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, marginTop: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.filo },
  linkText: { flex: 1, fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.ocra },
  latin: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto },
  fact: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText, marginTop: 14 },
  section: { fontFamily: fonts.fellSC, fontSize: 16, letterSpacing: 0.6, color: colors.muto, marginTop: 22, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, borderTopWidth: 1, borderTopColor: colors.filo },
  rowPlate: { width: 40, alignItems: 'flex-start' },
  rowName: { flex: 1, fontFamily: fonts.ui, fontSize: 16, color: colors.osso },
  rowDays: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
  title: { fontFamily: fonts.fell, fontSize: 26, lineHeight: 31, color: colors.osso, marginTop: 24, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.filo },
  body: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.tipText, marginTop: 10 },
  support: { marginTop: 18, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.filo, gap: 10 },
  item: { flexDirection: 'row', gap: 12 },
  // allineato alla prima riga del testo
  seed: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.ocra, marginTop: 8.5 },
  itemText: { flex: 1, fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.osso },
});
