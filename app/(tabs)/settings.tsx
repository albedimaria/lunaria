import Constants from 'expo-constants';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Sharing from 'expo-sharing';
import * as Updates from 'expo-updates';
import { router } from 'expo-router';
import { Children, useEffect, useState, type ReactNode } from 'react';
import { requestPinWidget } from 'react-native-android-widget';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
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
import { Icon } from '../../src/ui/Icon';
import { colors, fonts } from '../../src/ui/theme';

/** Un gruppo di righe, separate da un filetto tranne l'ultima. */
function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  const rows = Children.toArray(children);
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle} accessibilityRole="header">
        {title}
      </Text>
      {intro ? <Text style={styles.intro}>{intro}</Text> : null}
      {rows.map((row, i) => (
        <View key={i} style={i < rows.length - 1 && styles.line}>
          {row}
        </View>
      ))}
    </View>
  );
}

interface RowProps {
  label: string;
  note?: string;
  testID?: string;
}

/** Riga toccabile: apre una schermata (`chevron`), mostra un valore o esegue un'azione. */
function Row({ label, note, testID, value, chevron, onPress }: RowProps & { value?: string; chevron?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}, ${value}` : label}
      accessibilityHint={note}
      testID={testID}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <RowText label={label} note={note} />
      {value ? <Text style={styles.value}>{value}</Text> : null}
      {chevron ? <Icon name="chevron" size={18} color={colors.muto} /> : null}
    </Pressable>
  );
}

/** Interruttore: si tocca tutta la riga. */
function ToggleRow({ label, note, testID, value, onChange }: RowProps & { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      accessibilityHint={note}
      testID={testID}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <RowText label={label} note={note} />
      <View pointerEvents="none" importantForAccessibility="no-hide-descendants">
        <Switch value={value} trackColor={{ false: colors.filo, true: '#6B5420' }} thumbColor={value ? colors.ocra : colors.muto} />
      </View>
    </Pressable>
  );
}

function RowText({ label, note }: { label: string; note?: string }) {
  return (
    <View style={styles.rowText}>
      <Text style={styles.rowLabel}>{label}</Text>
      {note ? <Text style={styles.note}>{note}</Text> : null}
    </View>
  );
}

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

        <Section title="Lei">
          <Row label="Note su di lei" note="Cibo, fiori, scorte e date importanti." chevron onPress={() => router.push('/notes')} testID="open-notes" />
          <Row label="Cosa ho notato" chevron onPress={() => router.push('/insights')} testID="open-insights" />
          <Row label="Statistiche" chevron onPress={() => router.push('/stats')} testID="open-stats" />
        </Section>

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

/** Margine della pagina: le righe lo coprono, così il tocco si vede da bordo a bordo. */
const MARGIN = 22;

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingTop: 8, paddingBottom: 40 },
  title: { fontFamily: fonts.fell, fontSize: 34, color: colors.osso, paddingHorizontal: MARGIN },
  section: { marginTop: 34 },
  sectionTitle: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginBottom: 4, paddingHorizontal: MARGIN },
  intro: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.muto, paddingHorizontal: MARGIN, marginTop: 2, marginBottom: 4 },
  line: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56, paddingVertical: 12, paddingHorizontal: MARGIN },
  pressed: { backgroundColor: colors.notte },
  rowText: { flex: 1 },
  rowLabel: { fontFamily: fonts.ui, fontSize: 18, lineHeight: 24, color: colors.osso },
  note: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 21, color: colors.muto, marginTop: 1 },
  value: { fontFamily: fonts.ui, fontSize: 18, color: colors.ocra },
  footer: { fontFamily: fonts.ui, fontSize: 15, lineHeight: 21, color: colors.muto, marginTop: 36, paddingHorizontal: MARGIN },
});
