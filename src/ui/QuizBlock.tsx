import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { QUIZ, type QuizId } from '../content/quiz.it';
import { answerQuiz } from '../domain/actions';
import { answerOf, optionOrder, questionFor, RIGHT } from '../domain/quiz';
import { useApp } from '../state/AppProvider';
import { useStrings } from '../state/strings';
import { openArticle } from './ArticleRows';
import { Icon } from './Icon';
import { LinkRow } from './Reading';
import { colors, fonts } from './theme';

/**
 * La domanda del giorno in Oggi: una riga chiusa, che un tocco apre sul posto e un altro richiude.
 * Dopo la risposta mostra quella giusta, una spiegazione e l'articolo, e resta aperta finché l'app
 * non viene riavviata.
 */
export function QuizBlock() {
  const t = useStrings();
  const { state, today, update } = useApp();
  const [open, setOpen] = useState(false);
  const question = questionFor<{ id: QuizId; article: (typeof QUIZ)[number]['article'] }>(QUIZ, state.quiz, today);
  if (!question) return null;
  const { q, options, why } = t.quiz[question.id];
  const answer = answerOf(state.quiz, today);
  // una risposta importata da una versione con altre domande non conta come risposta a questa
  const choice = answer?.questionId === question.id ? answer.choice : null;
  const answered = choice !== null;

  return (
    <View testID="quiz">
      <Pressable
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityLabel={`${t.more.quiz.title}. ${q}`}
        accessibilityState={{ expanded: open }}
        testID="quiz-toggle"
        style={({ pressed }) => [styles.head, pressed && { opacity: 0.7 }]}
      >
        <Text style={styles.title}>{t.more.quiz.title}</Text>
        <View style={styles.row}>
          <Text style={[styles.question, styles.rowText]} testID="quiz-question">
            {q}
          </Text>
          <View style={open ? styles.down : null}>
            <Icon name="chevron" size={14} color={colors.muto} />
          </View>
        </View>
      </Pressable>
      {open ? (
        <>
          <View style={styles.options}>
            {optionOrder(question.id).map((i) => {
              const right = answered && i === RIGHT;
              const mine = choice === i;
              const mark = right ? t.more.quiz.rightOption : mine ? t.more.quiz.yourOption : null;
              return (
                <Pressable
                  key={i}
                  disabled={answered}
                  onPress={() => {
                    Haptics.selectionAsync();
                    update((s) => answerQuiz(s, today, question.id, i));
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={mark ? `${options[i]}, ${mark}` : options[i]}
                  accessibilityState={{ disabled: answered, selected: mine }}
                  testID={i === RIGHT ? 'quiz-right' : `quiz-option-${i}`}
                  style={({ pressed }) => [styles.option, right && styles.right, pressed && { backgroundColor: colors.notte }]}
                >
                  <Text style={[styles.optionText, answered && !right && { color: colors.muto }]}>{options[i]}</Text>
                  {mark ? <Text style={[styles.mark, right && { color: colors.ocra }]}>{mark}</Text> : null}
                </Pressable>
              );
            })}
          </View>
          {answered ? (
            <View testID="quiz-answer">
              <View accessible accessibilityLiveRegion="polite">
                <Text style={styles.outcome}>{choice === RIGHT ? t.more.quiz.right : t.more.quiz.wrong}</Text>
                <Text style={styles.why}>{why}</Text>
              </View>
              <View style={styles.link}>
                <LinkRow label={t.more.quiz.read(t.library.articles[question.article].title)} testID="quiz-read" onPress={() => openArticle(question.article)} />
              </View>
            </View>
          ) : null}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  // la riga copre tutto il blocco di Oggi, margini compresi: l'area di tocco supera i 48dp
  head: { marginTop: -14, marginBottom: -26, paddingTop: 14, paddingBottom: 26 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { flex: 1 },
  down: { transform: [{ rotate: '90deg' }] },
  title: { fontFamily: fonts.fellSC, fontSize: 18, lineHeight: 24, color: colors.ocra, letterSpacing: 0.6, marginBottom: 8 },
  question: { fontFamily: fonts.ui, fontSize: 16.5, lineHeight: 23, color: colors.osso },
  options: { gap: 8, marginTop: 12 },
  option: { minHeight: 48, justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 14, borderWidth: 1, borderColor: colors.filo, borderRadius: 12 },
  right: { borderColor: colors.ocra },
  optionText: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 22, color: colors.osso },
  mark: { fontFamily: fonts.ui, fontSize: 14, lineHeight: 19, color: colors.muto, marginTop: 1 },
  outcome: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 23, color: colors.osso, marginTop: 14 },
  why: { fontFamily: fonts.ui, fontSize: 15.5, lineHeight: 23, color: colors.tipText, marginTop: 2 },
  link: { marginTop: 14 },
});
