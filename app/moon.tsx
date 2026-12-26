import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { updateNotes } from '../src/domain/actions';
import { MAX_NOTE_LENGTH } from '../src/domain/backup';
import { MOON_PHASES, type MoonPhase } from '../src/domain/moon';
import { useApp } from '../src/state/AppProvider';
import { SubScreen } from '../src/ui/SubScreen';
import { useStrings } from '../src/state/strings';
import { colors, fonts } from '../src/ui/theme';

/** Una nota per ciascuna fase della luna: si salva quando lasci il campo e quando torni indietro. */
export default function MoonNotesScreen() {
  const t = useStrings();
  const { state, update } = useApp();
  const [draft, setDraft] = useState<Record<MoonPhase, string>>(state.notes.moon);
  const latest = useRef(draft);
  latest.current = draft;
  const saved = useRef(state.notes.moon);
  saved.current = state.notes.moon;

  // all'uscita salva anche il campo che ha ancora il cursore
  useEffect(
    () => () => {
      const d = latest.current;
      if (MOON_PHASES.some((p) => saved.current[p] !== d[p])) update((s) => updateNotes(s, { moon: d }));
    },
    [update],
  );

  return (
    <SubScreen title={t.moon.notesRow} testID="moon-notes">
      <Text style={styles.intro}>{t.moon.notesIntro}</Text>
      {MOON_PHASES.map((phase) => (
        <View key={phase} style={styles.field}>
          <Text style={styles.label}>{t.moon.phase[phase]}</Text>
          <TextInput
            testID={`moon-note-${phase}`}
            value={draft[phase]}
            onChangeText={(text) => setDraft({ ...draft, [phase]: text })}
            onEndEditing={() => update((s) => updateNotes(s, { moon: latest.current }))}
            placeholder={t.moon.notePlaceholder}
            placeholderTextColor={colors.dayOut}
            maxLength={MAX_NOTE_LENGTH}
            style={styles.input}
            accessibilityLabel={t.moon.phase[phase]}
          />
        </View>
      ))}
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
});
