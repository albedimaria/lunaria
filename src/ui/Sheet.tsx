import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from './theme';

interface Props {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  testID?: string;
}

/** Foglio dal basso su fondo oscurato. */
export function Sheet({ visible, onClose, children, testID }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <Pressable style={styles.dim} onPress={onClose} accessibilityLabel="Chiudi" />
      <View style={[styles.sheet, { paddingBottom: 30 + insets.bottom }]} testID={testID}>
        <View style={styles.grab} />
        {children}
      </View>
    </Modal>
  );
}

export const sheetStyles = StyleSheet.create({
  grab: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.filo, alignSelf: 'center', marginBottom: 10 },
});

const styles = StyleSheet.create({
  dim: { ...StyleSheet.absoluteFill, backgroundColor: colors.dim },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.notte,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: colors.filo,
    paddingHorizontal: 22,
    paddingTop: 16,
  },
  grab: sheetStyles.grab,
});
