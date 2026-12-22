import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { updateNotes } from '../src/domain/actions';
import { isMonthDay, MAX_NOTE_LENGTH } from '../src/domain/backup';
import { NOTE_FIELDS, type Notes } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { Pill } from '../src/ui/Pill';
import { SubScreen } from '../src/ui/SubScreen';
import { useStrings } from '../src/state/strings';
import { colors, fonts } from '../src/ui/theme';

/** «14/3» o «14/03» → «03-14»; null se non è una data. */
function parseDayMonth(text: string): string | null {
  const m = text.trim().match(/^(\d{1,2})\s*[/.\-]\s*(\d{1,2})$/);
  if (!m) return null;
  const md = `${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return isMonthDay(md) ? md : null;
}

/** Note su di lei: si salvano quando lasci il campo e quando torni indietro. */
export default function NotesScreen() {
  const t = useStrings();
  const { state, update } = useApp();
  const [draft, setDraft] = useState<Notes>(state.notes);
  const [label, setLabel] = useState('');
  const [day, setDay] = useState('');
  const [dateError, setDateError] = useState(false);
  const latest = useRef(draft);
  latest.current = draft;
  const stateRef = useRef(state);
  stateRef.current = state;

  const save = (patch: Partial<Notes>) => update((s) => updateNotes(s, patch));

  // all'uscita salva anche il campo che ha ancora il cursore
  useEffect(
    () => () => {
      const d = latest.current;
      const s = stateRef.current;
      // solo i campi di testo: date, consigli e idee si salvano per conto loro
      const patch = Object.fromEntries(NOTE_FIELDS.map((field) => [field, d[field]]));
      if (NOTE_FIELDS.some((field) => s.notes[field] !== d[field])) update((st) => updateNotes(st, patch));
    },
    [update],
  );

  const addDate = () => {
    const md = parseDayMonth(day);
    if (!label.trim() || !md) {
      setDateError(true);
      return;
    }
    if (draft.dates.some((d) => d.date === md && d.label === label.trim())) {
      setLabel('');
      setDay('');
      return;
    }
    const dates = [...draft.dates, { label: label.trim(), date: md }];
    setDraft({ ...draft, dates });
    save({ dates });
    setLabel('');
    setDay('');
    setDateError(false);
  };

  const removeDate = (i: number) => {
    const dates = draft.dates.filter((_, k) => k !== i);
    setDraft({ ...draft, dates });
    save({ dates });
  };

  return (
    <SubScreen title={t.notes.title} testID="notes">
      <Text style={styles.intro}>{t.notes.intro}</Text>
      {NOTE_FIELDS.map((field) => (
        <View key={field} style={styles.field}>
          <Text style={styles.label}>{t.notes.fields[field].label}</Text>
          <TextInput
            testID={`note-${field}`}
            value={draft[field]}
            onChangeText={(t) => setDraft({ ...draft, [field]: t })}
            onEndEditing={() => save({ [field]: draft[field] })}
            placeholder={t.notes.fields[field].placeholder}
            placeholderTextColor={colors.dayOut}
            maxLength={MAX_NOTE_LENGTH}
            style={styles.input}
            accessibilityLabel={t.notes.fields[field].label}
          />
        </View>
      ))}

      <Text style={styles.section}>{t.notes.dates}</Text>
      {draft.dates.map((d, i) => (
        <View key={`${d.date}-${d.label}`} style={styles.dateRow}>
          <Text style={styles.dateDay}>{t.dayMonth(`2024-${d.date}`)}</Text>
          <Text style={styles.dateLabel}>{d.label}</Text>
          <Pressable onPress={() => removeDate(i)} style={styles.removeBtn} hitSlop={10} accessibilityRole="button" accessibilityLabel={t.notes.removeDate(d.label)}>
            <Text style={styles.remove}>{t.notes.remove}</Text>
          </Pressable>
        </View>
      ))}
      <View style={styles.addRow}>
        <TextInput
          value={label}
          onChangeText={setLabel}
          placeholder={t.notes.dateLabelPlaceholder}
          placeholderTextColor={colors.dayOut}
          maxLength={MAX_NOTE_LENGTH}
          style={[styles.input, { flex: 1 }]}
          accessibilityLabel={t.notes.dateLabel}
          testID="date-label"
        />
        <TextInput
          value={day}
          onChangeText={setDay}
          placeholder={t.notes.dayPlaceholder}
          placeholderTextColor={colors.dayOut}
          keyboardType="numbers-and-punctuation"
          maxLength={5}
          style={[styles.input, { width: 86, textAlign: 'center' }]}
          accessibilityLabel={t.notes.day}
          testID="date-day"
        />
      </View>
      {dateError ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {t.notes.dateError}
        </Text>
      ) : null}
      <Pill label={t.notes.addDate} onPress={addDate} style={{ marginTop: 12 }} testID="date-add" />
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  intro: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.muto, marginTop: 6 },
  field: { marginTop: 18 },
  label: { fontFamily: fonts.ui, fontSize: 16, color: colors.osso, marginBottom: 6 },
  input: {
    fontFamily: fonts.ui,
    fontSize: 17,
    color: colors.osso,
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 46,
  },
  section: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginTop: 30, marginBottom: 4 },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  dateDay: { fontFamily: fonts.ui, fontSize: 16, color: colors.ocra, minWidth: 88, flexShrink: 1 },
  dateLabel: { fontFamily: fonts.ui, fontSize: 16, color: colors.osso, flexShrink: 0, maxWidth: '40%' },
  removeBtn: { marginLeft: 'auto' },
  remove: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
  error: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 21, color: colors.ocra, marginTop: 8 },
  addRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
});
