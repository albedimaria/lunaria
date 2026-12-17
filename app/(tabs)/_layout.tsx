import { Redirect, Tabs } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppProvider';
import { colors, fonts } from '../../src/ui/theme';

const LABELS: Record<string, string> = { index: 'Oggi', calendar: 'Calendario', settings: 'Impostazioni' };

export default function TabsLayout() {
  const { state } = useApp();
  const insets = useSafeAreaInsets();
  if (!state.settings.onboarded) return <Redirect href="/onboarding" />;
  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.ink } }}
      tabBar={({ state: nav, navigateToTab }) => (
        <View style={[styles.bar, { paddingBottom: 14 + insets.bottom }]}>
          {nav.routes.map((route, i) => {
            const on = nav.index === i;
            return (
              <Pressable
                key={route.key}
                testID={`tab-${route.name}`}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                onPress={() => {
                  if (!on) navigateToTab(route.key);
                }}
                style={styles.tab}
              >
                <Text style={[styles.label, on && styles.on]}>{LABELS[route.name] ?? route.name}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="calendar" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#1D1528',
    backgroundColor: colors.ink,
  },
  tab: { paddingHorizontal: 12, minHeight: 32, justifyContent: 'center' },
  label: { fontFamily: fonts.ui, fontSize: 13, color: colors.tabOff },
  on: { color: colors.ocra, fontFamily: fonts.uiSemi },
});
