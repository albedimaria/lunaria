import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { addGift, removeGift, toggleGiven } from '../src/domain/actions';
import { MAX_NOTE_LENGTH } from '../src/domain/backup';
import { useApp } from '../src/state/AppProvider';
import { useStrings } from '../src/state/strings';
import { Pill } from '../src/ui/Pill';
import { SubScreen } from '../src/ui/SubScreen';
import { colors, fonts } from '../src/ui/theme';

/** Le cose che lei ha nominato, da ritrovare prima di una data importante. */
export default function GiftsScreen() {
  const t = useStrings();
  const { state, today, update } = useApp();
  const [text, setText] = useState('');

  const add = () => {
    if (!text.trim()) return;
    update((s) => addGift(s, text, today));
    setText('');
  };

  return (
    <SubScreen title={t.giftsScreen.title} testID="gifts">
      <Text style={styles.intro}>{t.giftsScreen.intro}</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={add}
        placeholder={t.giftsScreen.placeholder}
        placeholderTextColor={colors.dayOut}
        maxLength={MAX_NOTE_LENGTH}
        returnKeyType="done"
        style={styles.input}
        accessibilityLabel={t.giftsScreen.input}
        testID="gift-text"
      />
      <Pill label={t.giftsScreen.add} onPress={add} style={{ marginTop: 12 }} testID="gift-add" />
      <View style={styles.list}>
        {state.notes.gifts.map((g) => (
          <View key={g.text} style={styles.item}>
            <Text style={[styles.gift, g.given && styles.given]}>{g.text}</Text>
            <View style={styles.actions}>
              <Text style={styles.meta}>{t.giftsScreen.added(t.dayMonth(g.added))}</Text>
              <Pill
                size="sm"
                label={t.giftsScreen.given}
                on={g.given}
                accessibilityLabel={t.giftsScreen.givenLabel(g.text)}
                onPress={() => update((s) => toggleGiven(s, g.text))}
              />
              <Pressable
                onPress={() => update((s) => removeGift(s, g.text))}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t.giftsScreen.removeGift(g.text)}
              >
                <Text style={styles.remove}>{t.giftsScreen.remove}</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  intro: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 22, color: colors.muto, marginTop: 6 },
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
    marginTop: 18,
  },
  list: { marginTop: 14 },
  item: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.divider },
  gift: { fontFamily: fonts.ui, fontSize: 17, lineHeight: 24, color: colors.osso },
  given: { color: colors.muto },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  meta: { flex: 1, fontFamily: fonts.ui, fontSize: 14.5, lineHeight: 20, color: colors.muto },
  remove: { fontFamily: fonts.ui, fontSize: 14.5, color: colors.muto },
});
