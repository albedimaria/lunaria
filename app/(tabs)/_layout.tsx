import { Redirect, Tabs } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/state/AppProvider';
import { Icon, type IconName } from '../../src/ui/Icon';
import { colors, fonts } from '../../src/ui/theme';

const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Oggi', icon: 'moon' },
  calendar: { label: 'Calendario', icon: 'calendar' },
  her: { label: 'Lei', icon: 'leaf' },
  settings: { label: 'Impostazioni', icon: 'gear' },
};

export default function TabsLayout() {
  const { state } = useApp();
  const insets = useSafeAreaInsets();
  if (!state.settings.onboarded) return <Redirect href="/onboarding" />;
  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.ink } }}
      tabBar={({ state: nav, navigateToTab }) => (
        <View style={[styles.bar, { paddingBottom: 8 + insets.bottom }]}>
          {nav.routes.map((route, i) => {
            const on = nav.index === i;
            const tab = TABS[route.name];
            return (
              <Pressable
                key={route.key}
                testID={`tab-${route.name}`}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                accessibilityLabel={tab?.label}
                onPress={() => {
                  if (!on) navigateToTab(route.key);
                }}
                style={styles.tab}
              >
                {tab ? <Icon name={tab.icon} size={22} color={on ? colors.ocra : colors.tabOff} /> : null}
                <Text style={[styles.label, on && styles.on]} numberOfLines={1} maxFontSizeMultiplier={1.1}>{tab?.label ?? route.name}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="calendar" />
      <Tabs.Screen name="her" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#1D1528',
    backgroundColor: colors.ink,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48, gap: 4 },
  label: { fontFamily: fonts.ui, fontSize: 12.5, color: colors.tabOff, textAlign: 'center' },
  on: { color: colors.ocra, fontFamily: fonts.ui },
});
