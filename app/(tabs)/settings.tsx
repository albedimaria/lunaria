import Constants from 'expo-constants';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Sharing from 'expo-sharing';
import * as Updates from 'expo-updates';
import { useEffect, useState } from 'react';
import { requestPinWidget } from 'react-native-android-widget';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { eraseAll, updateSettings } from '../../src/domain/actions';
import { BackupError, parseBackup, serialize } from '../../src/domain/backup';
import { localISODate } from '../../src/domain/date';
import { MOON_PHASES } from '../../src/domain/moon';
import type { Settings } from '../../src/domain/types';
import { listAutoBackups, readAutoBackup } from '../../src/services/autobackup';
import { eraseTraces } from '../../src/services/erase';
import { ensurePermission, sendTestNotification } from '../../src/services/notifications';
import { useApp } from '../../src/state/AppProvider';
import { WIDGET_NAME } from '../../src/widget/render';
import { Dialog, type DialogContent } from '../../src/ui/Dialog';
import { HourSheet } from '../../src/ui/HourSheet';
import { LANGUAGE_NAMES, LanguageSheet } from '../../src/ui/LanguageSheet';
import { MARGIN, Row, Section, ToggleRow } from '../../src/ui/Rows';
import { useStrings } from '../../src/state/strings';
import { colors, fonts } from '../../src/ui/theme';

export default function SettingsScreen() {
  const t = useStrings();
  const { state, today, update, replace } = useApp();
  const s = state.settings;
  const [dialog, setDialog] = useState<DialogContent | null>(null);
  const [hourOpen, setHourOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [autoCopies, setAutoCopies] = useState<string[]>([]);
  useEffect(() => {
    const read = () => {
      try {
        setAutoCopies(listAutoBackups());
      } catch {
        setAutoCopies([]);
      }
    };
    read();
    // la copia della settimana viene scritta poco dopo la modifica (vedi sync.ts)
    const t = setTimeout(read, 1500);
    return () => clearTimeout(t);
  }, [state]);
  const set = (patch: Partial<Settings>) => update((st) => updateSettings(st, patch));

  const toggleNotifications = async (on: boolean) => {
    if (on && !(await ensurePermission())) {
      setDialog({ title: t.settings.blockedTitle, text: t.settings.blockedText });
      return;
    }
    set({ notificationsEnabled: on });
  };

  const toggleBiometric = async (on: boolean) => {
    if (on) {
      const hasHw = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHw || !enrolled) {
        setDialog({ title: t.settings.noBiometricTitle, text: t.settings.noBiometricText });
        return;
      }
      const res = await LocalAuthentication.authenticateAsync({ promptMessage: t.settings.confirmBiometric });
      if (!res.success) return;
    }
    set({ biometric: on });
  };

  const exportBackup = async () => {
    try {
      const file = new File(Paths.cache, `lunaria-${today}.json`);
      await file.write(serialize(state));
      await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: t.settings.exportDialog });
    } catch (e) {
      setDialog({ title: t.settings.exportFailed, text: String(e) });
    }
  };

  const importBackup = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/*', '*/*'], copyToCacheDirectory: true });
    if (res.canceled || !res.assets?.[0]) return;
    try {
      const imported = parseBackup(await new File(res.assets[0].uri).text());
      setDialog({
        title: t.settings.importTitle,
        text: t.settings.importText(imported.cycles.length, imported.days.length),
        action: { label: t.settings.import, onPress: () => replace(imported) },
      });
    } catch (e) {
      setDialog({ title: t.settings.importInvalid, text: e instanceof BackupError ? t.backupErrors[e.code] : String(e) });
    }
  };

  const restoreAuto = async () => {
    const latest = autoCopies[0];
    if (!latest) return;
    try {
      const restored = await readAutoBackup(latest);
      setDialog({
        title: t.settings.restoreTitle,
        text: t.settings.restoreText(t.numericDate(latest), restored.cycles.length, restored.days.length),
        action: { label: t.settings.restoreAction, onPress: () => replace(restored) },
      });
    } catch (e) {
      setDialog({ title: t.settings.restoreInvalid, text: e instanceof BackupError ? t.backupErrors[e.code] : String(e) });
    }
  };

  // finché il salvataggio dello stato vuoto non riesce non si tocca altro: i dati restano interi
  const erase = async () => {
    if (!(await replace(eraseAll(state)))) return;
    try {
      await eraseTraces();
      router.replace('/onboarding');
    } catch {
      router.replace({ pathname: '/onboarding', params: { leftovers: '1' } });
    }
  };

  const testNotification = async () => {
    try {
      await sendTestNotification(s);
    } catch (e) {
      setDialog({ title: t.settings.testFailed, text: String(e instanceof Error ? e.message : e) });
    }
  };

  const version = Constants.expoConfig?.version ?? '';
  const update_ = Updates.createdAt && !Updates.isEmbeddedLaunch ? t.numericDate(localISODate(Updates.createdAt)) : null;

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>{t.settings.title}</Text>

        <Section title={t.settings.notifications}>
          <ToggleRow label={t.settings.notifications} note={t.settings.notificationsNote} testID="set-notifications" value={s.notificationsEnabled} onChange={toggleNotifications} />
          {s.notificationsEnabled ? (
            <Row label={t.settings.hour} value={`${String(s.notificationHour).padStart(2, '0')}:00`} onPress={() => setHourOpen(true)} testID="set-hour" />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label={t.settings.discreet} note={t.settings.discreetNote} value={s.discreet} onChange={(v) => set({ discreet: v })} />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label={t.settings.daily} note={t.settings.dailyNote} value={s.daily} onChange={(v) => set({ daily: v })} />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label={t.settings.notifyCycle} testID="set-notify-cycle" value={s.notifyCycle} onChange={(v) => set({ notifyCycle: v })} />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label={t.settings.notifyBand} testID="set-notify-band" value={s.notifyBand} onChange={(v) => set({ notifyBand: v })} />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label={t.settings.notifyDates} testID="set-notify-dates" value={s.notifyDates} onChange={(v) => set({ notifyDates: v })} />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label={t.settings.notifyMoon} note={t.settings.notifyMoonNote} testID="set-notify-moon" value={s.notifyMoon} onChange={(v) => set({ notifyMoon: v })} />
          ) : null}
          {s.notificationsEnabled ? <Row label={t.settings.test} testID="test-notification" onPress={testNotification} /> : null}
        </Section>

        <Section title={t.settings.forecast}>
          <ToggleRow label={t.settings.hormonal} note={t.settings.hormonalNote} testID="set-hormonal" value={s.hormonal} onChange={(v) => set({ hormonal: v })} />
        </Section>

        <Section title={t.moon.title}>
          <Row
            label={t.moon.notesRow}
            note={MOON_PHASES.map((p) => state.notes.moon[p]).filter(Boolean).join(', ') || undefined}
            chevron
            onPress={() => router.push('/moon')}
            testID="open-moon-notes"
          />
        </Section>

        <Section title={t.settings.phone}>
          <Row
            label={t.settings.language}
            value={s.language === 'auto' ? t.settings.languageAuto : LANGUAGE_NAMES[s.language]}
            onPress={() => setLanguageOpen(true)}
            testID="set-language"
          />
          <Row
            label={t.settings.widget}
            testID="pin-widget"
            onPress={() => requestPinWidget({ widgetName: WIDGET_NAME }).catch(() => {})}
          />
          <ToggleRow label={t.settings.biometric} note={t.settings.biometricNote} value={s.biometric} onChange={toggleBiometric} />
        </Section>

        <Section title={t.settings.backup} intro={t.settings.backupIntro}>
          <Row label={t.settings.export} onPress={exportBackup} testID="export-backup" />
          <Row label={t.settings.import} onPress={importBackup} testID="import-backup" />
          {autoCopies[0] ? (
            <Row
              label={t.settings.restore}
              note={t.settings.restoreNote(t.numericDate(autoCopies[0]))}
              onPress={restoreAuto}
              testID="restore-auto"
            />
          ) : null}
        </Section>

        <Section title={t.more.erase.section}>
          <Row label={t.more.consent.row} chevron onPress={() => router.push('/consent')} testID="open-consent" />
          <Row
            label={t.more.erase.label}
            note={t.more.erase.note}
            onPress={() => setDialog({ title: t.more.erase.title, text: t.more.erase.text, action: { label: t.more.erase.action, onPress: erase } })}
            testID="erase-all"
          />
        </Section>

        <Text style={styles.footer}>
          {t.settings.version(version, update_)}
          {'\n'}
          {t.settings.credits}
        </Text>
      </ScrollView>
      <HourSheet
        visible={hourOpen}
        value={s.notificationHour}
        onClose={() => setHourOpen(false)}
        onPick={(h) => {
          setHourOpen(false);
          set({ notificationHour: h });
        }}
      />
      <LanguageSheet
        visible={languageOpen}
        value={s.language}
        onClose={() => setLanguageOpen(false)}
        onPick={(language) => {
          setLanguageOpen(false);
          set({ language });
        }}
      />
      <Dialog content={dialog} onClose={() => setDialog(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingTop: 8, paddingBottom: 40 },
  title: { fontFamily: fonts.fell, fontSize: 34, color: colors.osso, paddingHorizontal: MARGIN },
  footer: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 36, paddingHorizontal: MARGIN },
});
