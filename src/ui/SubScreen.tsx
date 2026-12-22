import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

/** Schermata secondaria: freccia per tornare indietro, titolo, contenuto che scorre. */
export function SubScreen({ title, children, testID }: { title: string; children: ReactNode; testID?: string }) {
  const t = useStrings();
  return (
    <SafeAreaView style={styles.wrap} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" testID={testID}>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/her'))}
          accessibilityRole="button"
          accessibilityLabel={t.common.back}
          hitSlop={12}
          style={styles.back}
          testID="back"
        >
          <Text style={styles.backText}>‹  {t.common.back}</Text>
        </Pressable>
        <Text style={styles.title}>{title}</Text>
        <View style={{ marginTop: 8 }}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40 },
  back: { alignSelf: 'flex-start', minHeight: 40, justifyContent: 'center' },
  backText: { fontFamily: fonts.ui, fontSize: 16, color: colors.muto },
  title: { fontFamily: fonts.fell, fontSize: 30, color: colors.osso, marginTop: 4 },
});
