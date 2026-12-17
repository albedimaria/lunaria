import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { updateNotes } from '../src/domain/actions';
import { isMonthDay, MAX_NOTE_LENGTH } from '../src/domain/backup';
import type { NoteField, Notes } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { monthName } from '../src/ui/labels';
import { Pill } from '../src/ui/Pill';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

const FIELDS: { field: NoteField; label: string; placeholder: string }[] = [
  { field: 'food', label: 'Cibo preferito', placeholder: 'per esempio, il sushi' },
  { field: 'flowers', label: 'Fiori', placeholder: 'per esempio, le peonie' },
  { field: 'cheer', label: 'Cose che la tirano su', placeholder: 'per esempio, una passeggiata al mare' },
  { field: 'supplies', label: 'Scorte per i giorni del ciclo', placeholder: 'per esempio, tisane e cioccolato fondente' },
];

/** «14/3» o «14/03» → «03-14»; null se non è una data. */
function parseDayMonth(text: string): string | null {
  const m = text.trim().match(/^(\d{1,2})\s*[/.\-]\s*(\d{1,2})$/);
  if (!m) return null;
  const md = `${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return isMonthDay(md) ? md : null;
}

const dayMonthLabel = (md: string) => `${Number(md.slice(3))} ${monthName(Number(md.slice(0, 2))).toLowerCase()}`;

/** Note su di lei: si salvano quando lasci il campo e quando torni indietro. */
export default function NotesScreen() {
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
      if (FIELDS.some(({ field }) => s.notes[field] !== d[field])) update((st) => updateNotes(st, d));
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
    <SubScreen title="Note su di lei" testID="notes">
      <Text style={styles.intro}>I consigli e il promemoria prima del ciclo usano queste note. Restano su questo telefono.</Text>
      {FIELDS.map(({ field, label: l, placeholder }) => (
        <View key={field} style={styles.field}>
          <Text style={styles.label}>{l}</Text>
          <TextInput
            testID={`note-${field}`}
            value={draft[field]}
            onChangeText={(t) => setDraft({ ...draft, [field]: t })}
            onEndEditing={() => save({ [field]: draft[field] })}
            placeholder={placeholder}
            placeholderTextColor={colors.dayOut}
            maxLength={MAX_NOTE_LENGTH}
            style={styles.input}
            accessibilityLabel={l}
          />
        </View>
      ))}

      <Text style={styles.section}>Date importanti</Text>
      {draft.dates.map((d, i) => (
        <View key={`${d.date}-${d.label}`} style={styles.dateRow}>
          <Text style={styles.dateDay}>{dayMonthLabel(d.date)}</Text>
          <Text style={styles.dateLabel}>{d.label}</Text>
          <Pressable onPress={() => removeDate(i)} hitSlop={10} accessibilityRole="button" accessibilityLabel={`Togli ${d.label}`}>
            <Text style={styles.remove}>Togli</Text>
          </Pressable>
        </View>
      ))}
      <View style={styles.addRow}>
        <TextInput
          value={label}
          onChangeText={setLabel}
          placeholder="il suo compleanno"
          placeholderTextColor={colors.dayOut}
          maxLength={MAX_NOTE_LENGTH}
          style={[styles.input, { flex: 1 }]}
          accessibilityLabel="Che cosa si festeggia"
          testID="date-label"
        />
        <TextInput
          value={day}
          onChangeText={setDay}
          placeholder="gg/mm"
          placeholderTextColor={colors.dayOut}
          keyboardType="numbers-and-punctuation"
          maxLength={5}
          style={[styles.input, { width: 78, textAlign: 'center' }]}
          accessibilityLabel="Giorno e mese"
          testID="date-day"
        />
      </View>
      {dateError ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          Scrivi che cosa si festeggia e il giorno nella forma gg{'\u2060/\u2060'}mm.
        </Text>
      ) : null}
      <Pill label="Aggiungi la data" onPress={addDate} style={{ marginTop: 12 }} testID="date-add" />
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
  dateDay: { fontFamily: fonts.ui, fontSize: 16, color: colors.ocra, minWidth: 88 },
  dateLabel: { fontFamily: fonts.ui, fontSize: 16, color: colors.osso, flex: 1 },
  remove: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
  error: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 21, color: colors.ocra, marginTop: 8 },
  addRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
});
