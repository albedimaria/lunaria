import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Sheet } from './Sheet';
import { useStrings } from '../state/strings';
import { colors, fonts } from './theme';

export interface DialogContent {
  title: string;
  text: string;
  /** Azione da confermare; assente per un semplice avviso. */
  action?: { label: string; onPress: () => void };
}

/** Avvisi e conferme nello stile dell'app, al posto della finestra grigia di Android. */
export function Dialog({ content: current, onClose }: { content: DialogContent | null; onClose: () => void }) {
  const t = useStrings();
  // in chiusura il foglio sfuma: il testo resta quello appena letto
  const last = useRef(current);
  if (current) last.current = current;
  const content = last.current;
  const action = content?.action;
  return (
    <Sheet visible={!!current} onClose={onClose} testID="dialog">
      <Text style={styles.title} accessibilityRole="header">
        {content?.title}
      </Text>
      <Text style={styles.text}>{content?.text}</Text>
      <View style={styles.buttons}>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          testID="dialog-close"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.close}>{action ? t.common.cancel : t.common.close}</Text>
        </Pressable>
        {action ? (
          <Pressable
            onPress={() => {
              onClose();
              action.onPress();
            }}
            accessibilityRole="button"
            testID="dialog-action"
            style={({ pressed }) => [styles.button, styles.primary, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.action}>{action.label}</Text>
          </Pressable>
        ) : null}
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.fell, fontSize: 26, lineHeight: 31, color: colors.osso, marginTop: 4 },
  text: { fontFamily: fonts.ui, fontSize: 16, lineHeight: 24, color: colors.tipText, marginTop: 8 },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 22 },
  button: { flex: 1, minHeight: 50, borderRadius: 25, paddingHorizontal: 14, paddingVertical: 6, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: colors.divider },
  primary: { backgroundColor: colors.ocra },
  close: { fontFamily: fonts.ui, fontSize: 17, textAlign: 'center', color: colors.osso },
  action: { fontFamily: fonts.ui, fontSize: 17, textAlign: 'center', color: colors.ink },
});
