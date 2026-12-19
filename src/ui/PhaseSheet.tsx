import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { PHASE_GUIDE } from '../content/phaseGuide';
import type { Phase } from '../domain/types';
import { PLANT_PLATE, PLANT_PLATE_SMALL } from './plants';
import { Sheet } from './Sheet';
import { colors, fonts } from './theme';

const PLATE_HEIGHT = 92;

/** «Capire la fase»: che cosa succede in questi giorni e che cosa aiuta. Si apre dal nome della pianta. */
export function PhaseSheet({ phase, visible, onClose }: { phase: Phase; visible: boolean; onClose: () => void }) {
  const guide = PHASE_GUIDE[phase];
  return (
    <Sheet visible={visible} onClose={onClose} testID="phase-sheet" scroll>
      <View style={styles.head}>
        <Image
          source={PLANT_PLATE_SMALL[phase]}
          style={{ height: PLATE_HEIGHT, width: PLATE_HEIGHT * PLANT_PLATE[phase].ratio }}
          contentFit="contain"
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
        <Text style={styles.title} accessibilityRole="header">
          {guide.title}
        </Text>
      </View>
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
  head: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 6 },
  title: { flex: 1, fontFamily: fonts.fell, fontSize: 26, lineHeight: 31, color: colors.osso },
  body: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.tipText, marginTop: 10 },
  support: { marginTop: 18, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.filo, gap: 10 },
  item: { flexDirection: 'row', gap: 12 },
  // allineato alla prima riga del testo
  seed: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.ocra, marginTop: 8.5 },
  itemText: { flex: 1, fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.osso },
});
