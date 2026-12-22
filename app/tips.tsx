import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { addTip, removeTip } from '../src/domain/actions';
import { MAX_TIP_LENGTH } from '../src/domain/backup';
import { followedTips } from '../src/domain/followed';
import { tipText } from '../src/domain/tips';
import { BANDS, type Band } from '../src/domain/types';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { MOOD_EMOJI } from '../src/ui/labels';
import { Pill } from '../src/ui/Pill';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** I consigli scritti dall'utente e quelli che ha seguito, con l'umore del giorno dopo. */
export default function TipsScreen() {
  const t = useStrings();
  const { state, today, update } = useApp();
  const [text, setText] = useState('');
  const [band, setBand] = useState<Band>(2);
  const mine = state.notes.tips;
  const followed = useMemo(() => {
    const byId = new Map([...t.tips, ...mine].map((tip) => [tip.id, tipText(tip, state.notes)]));
    return followedTips(state).flatMap((f) => {
      const label = byId.get(f.tipId);
      return label ? [{ ...f, label }] : [];
    });
  }, [state, mine, t]);

  const add = () => {
    if (!text.trim()) return;
    update((s) => addTip(s, text, band, today));
    setText('');
  };

  return (
    <SubScreen title={t.tipsScreen.title} testID="tips">
      <Text style={styles.intro}>{t.tipsScreen.intro}</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder={t.tipsScreen.placeholder}
        placeholderTextColor={colors.dayOut}
        maxLength={MAX_TIP_LENGTH}
        multiline
        submitBehavior="blurAndSubmit"
        style={styles.input}
        accessibilityLabel={t.tipsScreen.input}
        testID="tip-text"
      />
      <Text style={styles.label}>{t.tipsScreen.band}</Text>
      <View style={styles.bands}>
        {BANDS.map((b) => (
          <Pill key={b} label={t.band[b]} on={b === band} onPress={() => setBand(b)} testID={`tip-band-${b}`} />
        ))}
      </View>
      <Pill label={t.tipsScreen.add} onPress={add} style={{ marginTop: 16 }} testID="tip-add" />

      <View style={styles.list}>
        {mine.map((tip) => (
          <View key={tip.id} style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.tip}>{tip.text}</Text>
              <Text style={styles.meta}>{t.band[tip.band]}</Text>
            </View>
            <Pressable
              onPress={() => update((s) => removeTip(s, tip.id))}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={t.tipsScreen.removeTip(tip.text)}
            >
              <Text style={styles.remove}>{t.tipsScreen.remove}</Text>
            </Pressable>
          </View>
        ))}
      </View>

      {followed.length ? (
        <View testID="followed">
          <Text style={styles.section} accessibilityRole="header">
            {t.tipsScreen.followed}
          </Text>
          <Text style={styles.intro}>{t.tipsScreen.followedIntro}</Text>
          {followed.map((f) => (
            <View key={`${f.date}-${f.tipId}`} style={styles.row} accessible>
              <View style={styles.rowText}>
                <Text style={styles.tip}>{f.label}</Text>
                <Text style={styles.meta}>
                  {t.dayMonth(f.date)}, {f.nextMood ? `${MOOD_EMOJI[f.nextMood]} ${t.mood[f.nextMood]}` : t.tipsScreen.noMood}
                </Text>
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  intro: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.muto, marginTop: 6 },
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
    minHeight: 46,
    marginTop: 18,
  },
  label: { fontFamily: fonts.ui, fontSize: 16, color: colors.osso, marginTop: 18, marginBottom: 10 },
  bands: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  list: { marginTop: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.divider },
  rowText: { flex: 1 },
  tip: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.osso },
  meta: { fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto, marginTop: 2 },
  remove: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
  section: { fontFamily: fonts.fellSC, fontSize: 19, color: colors.ocra, letterSpacing: 0.6, marginTop: 30 },
});
