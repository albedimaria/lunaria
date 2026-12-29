import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { configureNotifications, stateAfterResponse } from '../src/services/notifications';
import { AppProvider, useApp } from '../src/state/AppProvider';
import { LockGate } from '../src/ui/LockGate';
import { colors, runtimeFonts } from '../src/ui/theme';

function NotificationResponses() {
  const { ready, state, update } = useApp();
  const { language } = state.settings;
  const last = Notifications.useLastNotificationResponse();
  useEffect(() => {
    configureNotifications({ language }).catch(() => {});
  }, [language]);
  useEffect(() => {
    if (!ready || !last) return;
    let handled = false;
    update((s) => {
      const next = stateAfterResponse(s, last);
      handled = next !== null;
      return next ?? s;
    }).then(() => {
      if (handled) Notifications.clearLastNotificationResponse();
    });
    if (last.notification.request.identifier) {
      Notifications.dismissNotificationAsync(last.notification.request.identifier).catch(() => {});
    }
  }, [ready, last, update]);
  return null;
}

function Root() {
  const { ready } = useApp();
  // se il carattere non si carica si parte comunque, con quello di sistema
  const [fontsLoaded, fontError] = useFonts(runtimeFonts);
  if (!ready || (!fontsLoaded && !fontError)) return <View style={{ flex: 1, backgroundColor: colors.ink }} />;
  return (
    <LockGate>
      <NotificationResponses />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.ink }, animation: 'fade' }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="notes" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="tips" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="gifts" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="history" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="cycle" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="phase" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="day" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="signal" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="moon" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="library" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="topic" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="article" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="profile" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="report" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="works" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="consent" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </LockGate>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider style={{ backgroundColor: colors.ink }}>
      <StatusBar style="light" />
      <AppProvider>
        <Root />
      </AppProvider>
    </SafeAreaProvider>
  );
}
