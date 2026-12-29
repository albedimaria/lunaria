import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { QUIZ, type QuizId } from '../content/quiz.it';
import { answerQuiz } from '../domain/actions';
import { answerOf, optionOrder, questionFor, RIGHT } from '../domain/quiz';
import { useApp } from '../state/AppProvider';
import { useStrings } from '../state/strings';
import { openArticle } from './ArticleRows';
import { LinkRow } from './Reading';
import { colors, fonts } from './theme';

/** La domanda del giorno in Oggi. Dopo la risposta mostra quella giusta, una spiegazione e l'articolo. */
export function QuizBlock() {
  const t = useStrings();
  const { state, today, update } = useApp();
  const question = questionFor<{ id: QuizId; article: (typeof QUIZ)[number]['article'] }>(QUIZ, state.quiz, today);
  if (!question) return null;
  const { q, options, why } = t.quiz[question.id];
  const answer = answerOf(state.quiz, today);
  // una risposta importata da una versione con altre domande non conta come risposta a questa
  const choice = answer?.questionId === question.id ? answer.choice : null;
  const answered = choice !== null;

  return (
    <View testID="quiz">
      <Text style={styles.title} accessibilityRole="header">
        {t.more.quiz.title}
      </Text>
      <Text style={styles.question} testID="quiz-question">
        {q}
      </Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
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
