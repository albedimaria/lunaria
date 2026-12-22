import { useEffect, useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { useStrings } from '../state/strings';
import { colors } from './theme';

interface Props {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  testID?: string;
  /**
   * Per i fogli lunghi: il contenuto scorre e il foglio si trascina dalla maniglia,
   * così il gesto per chiudere non ruba lo scorrimento.
   */
  scroll?: boolean;
}

const EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1);
const OPEN_MS = 280;
const CLOSE_MS = 200;
/** Un gesto veloce (punti al secondo) chiude anche se corto. */
const FLICK = 700;

/** Foglio che sale dal basso su fondo oscurato. Si chiude toccando fuori, con Indietro o trascinandolo giù. */
export function Sheet({ visible, onClose, children, testID, scroll }: Props) {
  // resta montato finché l'uscita non è finita
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) setMounted(true);
  if (!mounted) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <GestureHandlerRootView style={styles.root}>
        <Body visible={visible} onClose={onClose} onGone={() => setMounted(false)} testID={testID} scroll={scroll}>
          {children}
        </Body>
      </GestureHandlerRootView>
    </Modal>
  );
}

function Body({ visible, onClose, onGone, children, testID, scroll }: Props & { onGone: () => void }) {
  const t = useStrings();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { height: screen } = useWindowDimensions();
  /** 0 = chiuso, 1 = aperto: guida il fondo e, senza riduzione del movimento, la posizione. */
  const open = useSharedValue(0);
  const drag = useSharedValue(0);
  const height = useSharedValue(screen);

  useEffect(() => {
    if (visible) {
      drag.set(0);
      open.set(withTiming(1, { duration: OPEN_MS, easing: EASE_SHEET }));
      return;
    }
    open.set(
      withTiming(0, { duration: CLOSE_MS, easing: EASE_SHEET }, (finished) => {
        'worklet';
        if (finished) scheduleOnRN(onGone);
      }),
    );
    // onGone cambia a ogni render ma fa sempre la stessa cosa
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const pan = usePanGesture({
    activeOffsetY: [-12, 12],
    onUpdate: (e) => {
      'worklet';
      // verso l'alto oppone resistenza, verso il basso segue il dito
      drag.set(e.translationY > 0 ? e.translationY : e.translationY / 8);
    },
    onDeactivate: (e) => {
      'worklet';
      if (!e.canceled && (e.velocityY > FLICK || e.translationY > height.get() * 0.3)) scheduleOnRN(onClose);
      else drag.set(withSpring(0, { duration: 350, dampingRatio: 1 }));
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({
    opacity: reduced ? open.get() : 1,
    transform: [{ translateY: drag.get() + (reduced ? 0 : (1 - open.get()) * height.get()) }],
  }));
  const dimStyle = useAnimatedStyle(() => ({ opacity: open.get() }));

  return (
    <>
      <Animated.View style={[StyleSheet.absoluteFill, styles.dim, dimStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel={t.common.close} />
      </Animated.View>
      {scroll ? (
        <Animated.View
          style={[styles.sheet, styles.sheetScroll, { maxHeight: screen - insets.top - TOP_GAP }, sheetStyle]}
          onLayout={(e) => height.set(e.nativeEvent.layout.height)}
          testID={testID}
        >
          <GestureDetector gesture={pan}>
            <View style={styles.handle}>
              <View style={[styles.grab, styles.grabInHandle]} />
            </View>
          </GestureDetector>
          <ScrollView
            style={styles.scroller}
            contentContainerStyle={{ paddingHorizontal: PADDING, paddingBottom: 30 + insets.bottom }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        </Animated.View>
      ) : (
        <GestureDetector gesture={pan}>
          <Animated.View
            style={[styles.sheet, { paddingBottom: 30 + insets.bottom }, sheetStyle]}
            onLayout={(e) => height.set(e.nativeEvent.layout.height)}
            testID={testID}
          >
            <View style={styles.grab} />
            {children}
          </Animated.View>
        </GestureDetector>
      )}
    </>
  );
}

const PADDING = 22;
/** Spazio lasciato sopra un foglio lungo, per vedere che sotto c'è la pagina. */
const TOP_GAP = 56;

const styles = StyleSheet.create({
  root: { flex: 1 },
  dim: { backgroundColor: colors.dim },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.notte,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: colors.filo,
    paddingHorizontal: PADDING,
    paddingTop: 12,
  },
  sheetScroll: { paddingHorizontal: 0, paddingTop: 0 },
  /** Zona larga da afferrare, attorno alla maniglia. */
  handle: { paddingTop: 12, paddingBottom: 4 },
  grabInHandle: { marginBottom: 10 },
  scroller: { flexGrow: 0 },
  grab: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.filo, alignSelf: 'center', marginBottom: 14 },
});
