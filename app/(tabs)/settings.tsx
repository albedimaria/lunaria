import Constants from 'expo-constants';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Sharing from 'expo-sharing';
import * as Updates from 'expo-updates';
import { router, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { requestPinWidget } from 'react-native-android-widget';
import type { ReactNode } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { updateSettings } from '../../src/domain/actions';
import { BackupError, parseBackup, serialize } from '../../src/domain/backup';
import type { Settings } from '../../src/domain/types';
import { listAutoBackups, readAutoBackup } from '../../src/services/autobackup';
import { ensurePermission, sendTestNotification } from '../../src/services/notifications';
import { useApp } from '../../src/state/AppProvider';
import { WIDGET_NAME } from '../../src/widget/render';
import { Pill } from '../../src/ui/Pill';
import { colors, fonts } from '../../src/ui/theme';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ label, note, children }: { label: string; note?: string; children: ReactNode }) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        {note ? <Text style={styles.note}>{note}</Text> : null}
      </View>
      {children}
    </View>
  );
}

function Link({ label, note, href, testID }: { label: string; note?: string; href: Href; testID?: string }) {
  return (
    <Pressable onPress={() => router.push(href)} accessibilityRole="button" testID={testID} style={({ pressed }) => pressed && { opacity: 0.7 }}>
      <Row label={label} note={note}>
        <Text style={styles.chevron}>›</Text>
      </Row>
    </Pressable>
  );
}

const shortDate = (iso: string) => `${Number(iso.slice(8))}/${Number(iso.slice(5, 7))}/${iso.slice(0, 4)}`;

function Toggle({ value, onChange, testID, label }: { value: boolean; onChange: (v: boolean) => void; testID?: string; label: string }) {
  return (
    <Switch
      value={value}
      onValueChange={onChange}
      testID={testID}
      accessibilityLabel={label}
      trackColor={{ false: colors.filo, true: '#6B5420' }}
      thumbColor={value ? colors.ocra : colors.muto}
    />
  );
}

export default function SettingsScreen() {
  const { state, today, update, replace } = useApp();
  const s = state.settings;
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
      Alert.alert('Notifiche bloccate', 'Attivale per Lunaria nelle impostazioni di Android.');
      return;
    }
    set({ notificationsEnabled: on });
  };

  const toggleBiometric = async (on: boolean) => {
    if (on) {
      const hasHw = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!hasHw || !enrolled) {
        Alert.alert('Impronta non disponibile', 'Registra un’impronta nelle impostazioni di Android.');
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
      Alert.alert('Esportazione non riuscita', String(e));
    }
  };

  const importBackup = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/*', '*/*'], copyToCacheDirectory: true });
    if (res.canceled || !res.assets?.[0]) return;
    try {
      const imported = parseBackup(await new File(res.assets[0].uri).text());
      Alert.alert(
        'Importare il backup?',
        `Contiene ${imported.cycles.length} cicli e ${imported.days.length} giorni segnati. I dati attuali verranno sostituiti.`,
        [
          { text: 'Annulla', style: 'cancel' },
          { text: 'Importa', style: 'destructive', onPress: () => replace(imported) },
        ],
      );
    } catch (e) {
      Alert.alert('File non valido', e instanceof BackupError ? e.message : String(e));
    }
  };

  const restoreAuto = async () => {
    const latest = autoCopies[0];
    if (!latest) return;
    try {
      const restored = await readAutoBackup(latest);
      Alert.alert(
        'Ripristinare la copia automatica?',
        `La copia del ${shortDate(latest)} contiene ${restored.cycles.length} cicli e ${restored.days.length} giorni segnati. I dati attuali verranno sostituiti.`,
        [
          { text: 'Annulla', style: 'cancel' },
          { text: 'Ripristina', style: 'destructive', onPress: () => replace(restored) },
        ],
      );
    } catch (e) {
      Alert.alert('Copia non leggibile', e instanceof BackupError ? e.message : String(e));
    }
  };

  const testNotification = async () => {
    try {
      await sendTestNotification(s.discreet);
    } catch (e) {
      Alert.alert('Notifica non inviata', String(e instanceof Error ? e.message : e));
    }
  };

  const version = Constants.expoConfig?.version ?? '';
  const update_ = Updates.createdAt && !Updates.isEmbeddedLaunch ? Updates.createdAt.toLocaleDateString('it-IT') : null;

  return (
    <SafeAreaView style={styles.wrap} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Impostazioni</Text>

        <Section title="Lei">
          <Link label="Note su di lei" note="Cibo, fiori, scorte e date importanti." href="/notes" testID="open-notes" />
          <Link label="Cosa ho notato" href="/insights" testID="open-insights" />
          <Link label="Statistiche" href="/stats" testID="open-stats" />
        </Section>

        <Section title="Notifiche">
          <Row label="Notifiche" note="Al massimo tre a settimana.">
            <Toggle label="Notifiche" testID="set-notifications" value={s.notificationsEnabled} onChange={toggleNotifications} />
          </Row>
          <Row label="Orario">
            <View style={styles.stepper}>
              <Pressable
                accessibilityLabel="Un'ora prima"
                hitSlop={8}
                style={styles.step}
                onPress={() => set({ notificationHour: (s.notificationHour + 23) % 24 })}
              >
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text style={styles.hour} testID="set-hour">
                {String(s.notificationHour).padStart(2, '0')}:00
              </Text>
              <Pressable
                accessibilityLabel="Un'ora dopo"
                hitSlop={8}
                style={styles.step}
                onPress={() => set({ notificationHour: (s.notificationHour + 1) % 24 })}
              >
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
          </Row>
          <Row label="Versione discreta" note="Mostra solo «Nuovo aggiornamento».">
            <Toggle label="Versione discreta" value={s.discreet} onChange={(v) => set({ discreet: v })} />
          </Row>
          <Row label="Notifica giornaliera" note="Una frase ogni giorno, oltre alle altre.">
            <Toggle label="Notifica giornaliera" value={s.daily} onChange={(v) => set({ daily: v })} />
          </Row>
          <Pill label="Invia notifica di prova" testID="test-notification" onPress={testNotification} style={styles.button} />
        </Section>

        <Section title="Widget">
          <Pill
            label="Aggiungi il widget alla Home"
            testID="pin-widget"
            onPress={() => requestPinWidget({ widgetName: WIDGET_NAME }).catch(() => {})}
            style={styles.button}
          />
        </Section>

        <Section title="Sicurezza">
          <Row label="Sblocco con impronta" note="Chiede l’impronta all’apertura.">
            <Toggle label="Sblocco con impronta" value={s.biometric} onChange={toggleBiometric} />
          </Row>
        </Section>

        <Section title="Backup">
          <Text style={styles.note}>I dati restano su questo telefono. Il backup è un file JSON da conservare dove preferisci.</Text>
          <View style={styles.pair}>
            <Pill label="Esporta" onPress={exportBackup} style={{ flex: 1 }} />
            <Pill label="Importa" onPress={importBackup} style={{ flex: 1 }} />
          </View>
          <Text style={[styles.note, { marginTop: 14 }]} testID="auto-backup-note">
            {autoCopies[0]
              ? `Ogni settimana Lunaria salva una copia sul telefono. L’ultima è del ${shortDate(autoCopies[0])}.`
              : 'Ogni settimana Lunaria salva una copia sul telefono.'}
          </Text>
          {autoCopies[0] ? <Pill label="Ripristina l’ultima copia" onPress={restoreAuto} style={styles.button} testID="restore-auto" /> : null}
        </Section>

        <Text style={styles.footer}>
          Lunaria {version}
          {update_ ? `, aggiornata il ${update_}` : ''}
        </Text>
        <Text style={styles.footer}>Incisioni di Köhler, Witte e Sibthorp, di pubblico dominio. Codice con licenza MIT.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.ink },
  scroll: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40 },
  title: { fontFamily: fonts.fell, fontSize: 30, color: colors.osso },
  section: { marginTop: 24 },
  sectionTitle: { fontFamily: fonts.fellSC, fontSize: 14, color: colors.ocra, letterSpacing: 0.6, marginBottom: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    minHeight: 52,
  },
  rowLabel: { fontFamily: fonts.uiMedium, fontSize: 17, color: colors.osso },
  note: { fontFamily: fonts.ui, fontSize: 15, color: colors.muto, marginTop: 2, lineHeight: 18 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  step: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.filo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 20, color: colors.osso, fontFamily: fonts.ui },
  hour: { fontFamily: fonts.uiMedium, fontSize: 17, color: colors.osso, minWidth: 48, textAlign: 'center' },
  button: { marginTop: 14 },
  pair: { flexDirection: 'row', gap: 10, marginTop: 12 },
  chevron: { fontFamily: fonts.ui, fontSize: 24, color: colors.muto, marginRight: 4 },
  footer: { fontFamily: fonts.ui, fontSize: 14, color: colors.muto, textAlign: 'center', marginTop: 18 },
});
