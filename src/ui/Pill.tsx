import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, fonts } from './theme';

interface Props {
  label?: string;
  icon?: ReactNode;
  on?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
  size?: 'sm' | 'md';
  children?: ReactNode;
}

/** Pulsante a filetto: bordo sottile, ocra quando attivo. */
export function Pill({ label, icon, on, onPress, onLongPress, style, testID, accessibilityLabel, size = 'md', children }: Props) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected: !!on }}
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [
        styles.base,
        size === 'sm' ? styles.sm : styles.md,
        on && styles.on,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon}
      {label ? <Text style={[size === 'sm' ? styles.textSm : styles.text, on && styles.textOn]}>{label}</Text> : null}
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: colors.filo,
    borderRadius: 22,
  },
  md: { paddingVertical: 11, paddingHorizontal: 14, minHeight: 44 },
  sm: { paddingVertical: 5, paddingHorizontal: 12, minHeight: 32, borderRadius: 16 },
  on: { borderColor: colors.ocra },
  pressed: { backgroundColor: colors.notte },
  text: { color: colors.osso, fontFamily: fonts.uiMedium, fontSize: 14 },
  textSm: { color: colors.osso, fontFamily: fonts.ui, fontSize: 13 },
  textOn: { color: colors.ocra },
});
