import { useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, TextInput, View } from 'react-native';
import { updateProfile } from '../src/domain/actions';
import { MAX_PROFILE_LENGTH } from '../src/domain/backup';
import { CLOSENESS, PROFILE_FIELDS, type Closeness, type ProfileField } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { openArticle } from '../src/ui/ArticleRows';
import { Pill } from '../src/ui/Pill';
import { LinkRow } from '../src/ui/Reading';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** «La sua scheda», da compilare insieme. Si salva quando lasci il campo e quando torni indietro. */
export default function ProfileScreen() {
  const t = useStrings();
  const { state, today, update } = useApp();
  const { profile } = state.notes;
  const p = t.more.profile;
  const [draft, setDraft] = useState<Record<ProfileField, string>>(profile);
  const latest = useRef({ draft, today });
  latest.current = { draft, today };

  const texts = (d: Record<ProfileField, string>) => Object.fromEntries(PROFILE_FIELDS.map((f) => [f, d[f]]));
  // all'uscita salva anche il campo che ha ancora il cursore; se non è cambiato niente la data resta quella
  // anche quando l'app va in sottofondo: Android può chiuderla senza passare dall'uscita
  useEffect(() => {
    const save = () => {
      const { draft: d, today: date } = latest.current;
      update((s) => updateProfile(s, texts(d), date));
    };
    const sub = AppState.addEventListener('change', (next) => {
      if (next !== 'active') save();
    });
    return () => {
      sub.remove();
      save();
    };
  }, [update]);
  const choose = (value: Closeness) =>
    update((s) => updateProfile(s, { closeness: s.notes.profile.closeness === value ? null : value }, today));

  return (
    <SubScreen title={p.title} testID="profile">
      <Text style={styles.intro}>{p.intro}</Text>

      <Text style={[styles.label, styles.field]}>{p.closeness}</Text>
      <View style={styles.choices}>
        {CLOSENESS.map((c) => (
          <Pill key={c} label={p.closenessOptions[c]} on={profile.closeness === c} onPress={() => choose(c)} testID={`closeness-${c}`} />
        ))}
      </View>

      {PROFILE_FIELDS.map((field) => (
        <View key={field} style={styles.field}>
          <Text style={styles.label}>{p.fields[field].label}</Text>
          <TextInput
            testID={`profile-${field}`}
            value={draft[field]}
            onChangeText={(text) => setDraft((d) => ({ ...d, [field]: text }))}
            onEndEditing={() => update((s) => updateProfile(s, { [field]: draft[field] }, today))}
            placeholder={p.fields[field].placeholder}
            placeholderTextColor={colors.dayOut}
            maxLength={MAX_PROFILE_LENGTH}
            multiline
            style={styles.input}
            accessibilityLabel={p.fields[field].label}
          />
        </View>
      ))}

      {profile.updated ? <Text style={styles.updated}>{p.updated(t.numericDate(profile.updated))}</Text> : null}
      <View style={styles.links}>
        <LinkRow label={t.library.articles.parlarne.title} testID="profile-talk" onPress={() => openArticle('parlarne')} />
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  intro: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.muto, marginTop: 6 },
  field: { marginTop: 22 },
  label: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.osso, marginBottom: 8 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  input: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 24,
    color: colors.osso,
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 72,
    textAlignVertical: 'top',
  },
  updated: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 21, color: colors.muto, marginTop: 20 },
  links: { marginTop: 24 },
});
