import Constants from 'expo-constants';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Sharing from 'expo-sharing';
import * as Updates from 'expo-updates';
import { useEffect, useState } from 'react';
import { requestPinWidget } from 'react-native-android-widget';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { updateSettings } from '../../src/domain/actions';
import { BackupError, parseBackup, serialize } from '../../src/domain/backup';
import type { Settings } from '../../src/domain/types';
import { listAutoBackups, readAutoBackup } from '../../src/services/autobackup';
import { ensurePermission, sendTestNotification } from '../../src/services/notifications';
import { useApp } from '../../src/state/AppProvider';
import { WIDGET_NAME } from '../../src/widget/render';
import { Dialog, type DialogContent } from '../../src/ui/Dialog';
import { HourSheet } from '../../src/ui/HourSheet';
import { MARGIN, Row, Section, ToggleRow } from '../../src/ui/Rows';
import { colors, fonts } from '../../src/ui/theme';

const shortDate = (iso: string) => `${Number(iso.slice(8))}/${Number(iso.slice(5, 7))}/${iso.slice(0, 4)}`;

export default function SettingsScreen() {
  const { state, today, update, replace } = useApp();
  const s = state.settings;
  const [dialog, setDialog] = useState<DialogContent | null>(null);
  const [hourOpen, setHourOpen] = useState(false);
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
      setDialog({ title: 'Notifiche bloccate', text: 'Attivale per Lunaria nelle impostazioni di Android.' });
      return;
    }
    set({ notificationsEnabled: on });
  };

  const toggleBiometric = async (on: boolean) => {
    if (on) {
      const hasHw = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHw || !enrolled) {
        setDialog({ title: 'Impronta non disponibile', text: 'Registra un’impronta nelle impostazioni di Android.' });
        return;
      }
      const res = await LocalAuthentication.authenticateAsync({ promptMessage: 'Conferma l’impronta' });
      if (!res.success) return;
    }
    set({ biometric: on });
  };

  const exportBackup = async () => {
    try {
      const file = new File(Paths.cache, `lunaria-${today}.json`);
      await file.write(serialize(state));
      await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: 'Salva il backup' });
    } catch (e) {
      setDialog({ title: 'Esportazione non riuscita', text: String(e) });
    }
  };

  const importBackup = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/*', '*/*'], copyToCacheDirectory: true });
    if (res.canceled || !res.assets?.[0]) return;
    try {
      const imported = parseBackup(await new File(res.assets[0].uri).text());
      setDialog({
        title: 'Importare il backup?',
        text: `Contiene ${imported.cycles.length} cicli e ${imported.days.length} giorni segnati. I dati attuali verranno sostituiti.`,
        action: { label: 'Importa', onPress: () => replace(imported) },
      });
    } catch (e) {
      setDialog({ title: 'File non valido', text: e instanceof BackupError ? e.message : String(e) });
    }
  };

  const restoreAuto = async () => {
    const latest = autoCopies[0];
    if (!latest) return;
    try {
      const restored = await readAutoBackup(latest);
      setDialog({
        title: 'Ripristinare la copia automatica?',
        text: `La copia del ${shortDate(latest)} contiene ${restored.cycles.length} cicli e ${restored.days.length} giorni segnati. I dati attuali verranno sostituiti.`,
        action: { label: 'Ripristina', onPress: () => replace(restored) },
      });
    } catch (e) {
      setDialog({ title: 'Copia non leggibile', text: e instanceof BackupError ? e.message : String(e) });
    }
  };

  const testNotification = async () => {
    try {
      await sendTestNotification(s.discreet);
    } catch (e) {
      setDialog({ title: 'Notifica non inviata', text: String(e instanceof Error ? e.message : e) });
    }
  };

  const version = Constants.expoConfig?.version ?? '';
  const update_ = Updates.createdAt && !Updates.isEmbeddedLaunch ? Updates.createdAt.toLocaleDateString('it-IT') : null;

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Impostazioni</Text>

        <Section title="Notifiche">
          <ToggleRow label="Notifiche" note="Al massimo tre a settimana." testID="set-notifications" value={s.notificationsEnabled} onChange={toggleNotifications} />
          {s.notificationsEnabled ? (
            <Row label="Orario" value={`${String(s.notificationHour).padStart(2, '0')}:00`} onPress={() => setHourOpen(true)} testID="set-hour" />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label="Versione discreta" note="Mostra solo «Nuovo aggiornamento»." value={s.discreet} onChange={(v) => set({ discreet: v })} />
          ) : null}
          {s.notificationsEnabled ? (
            <ToggleRow label="Notifica giornaliera" note="Una frase ogni giorno, oltre alle altre." value={s.daily} onChange={(v) => set({ daily: v })} />
          ) : null}
          {s.notificationsEnabled ? <Row label="Invia notifica di prova" testID="test-notification" onPress={testNotification} /> : null}
        </Section>

        <Section title="Telefono">
          <Row
            label="Aggiungi il widget alla Home"
            testID="pin-widget"
            onPress={() => requestPinWidget({ widgetName: WIDGET_NAME }).catch(() => {})}
          />
          <ToggleRow label="Sblocco con impronta" note="Chiede l’impronta all’apertura." value={s.biometric} onChange={toggleBiometric} />
        </Section>

        <Section title="Backup" intro="I dati restano su questo telefono. Il backup è un file JSON da conservare dove preferisci.">
          <Row label="Esporta" onPress={exportBackup} testID="export-backup" />
          <Row label="Importa" onPress={importBackup} testID="import-backup" />
          {autoCopies[0] ? (
            <Row
              label="Ripristina l’ultima copia"
              note={`Ogni settimana Lunaria salva una copia sul telefono. L’ultima è del ${shortDate(autoCopies[0])}.`}
              onPress={restoreAuto}
              testID="restore-auto"
            />
          ) : null}
        </Section>

        <Text style={styles.footer}>
          Lunaria {version}
          {update_ ? `, aggiornata il ${update_}` : ''}
          {'\n'}Incisioni di Köhler, Witte e Sibthorp, di pubblico dominio. Codice con licenza MIT.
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
