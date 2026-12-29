import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

/** Schermata secondaria: freccia per tornare indietro, titolo, contenuto che scorre. */
export function SubScreen({ title, children, action, testID }: { title: string; children: ReactNode; /** Comando a destra della freccia, per esempio il segnalibro. */ action?: ReactNode; testID?: string }) {
  const t = useStrings();
  return (
    <SafeAreaView style={styles.wrap} edges={['top', 'bottom']}>
      {/* la tastiera accorcia la pagina: il campo in cui si scrive resta visibile */}
      <KeyboardAvoidingView behavior="padding" style={styles.body}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" testID={testID}>
          <View style={styles.bar}>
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
            {action}
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <View style={{ marginTop: 8 }}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  body: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40 },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 40 },
  back: { minHeight: 40, justifyContent: 'center' },
  backText: { fontFamily: fonts.ui, fontSize: 16, color: colors.muto },
  title: { fontFamily: fonts.fell, fontSize: 30, color: colors.osso, marginTop: 4 },
});
