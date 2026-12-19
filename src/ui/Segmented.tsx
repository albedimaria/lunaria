import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from './theme';

interface Props<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  testID?: string;
}

/** Scelta fra due o tre viste della stessa schermata. */
export function Segmented<T extends string>({ options, value, onChange, testID }: Props<T>) {
  return (
    <View style={styles.wrap} accessibilityRole="tablist" testID={testID}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            testID={testID ? `${testID}-${o.value}` : undefined}
            style={[styles.option, on && styles.on]}
          >
            <Text style={[styles.label, on && styles.labelOn]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignSelf: 'flex-start', borderWidth: 1, borderColor: colors.filo, borderRadius: 24, padding: 3 },
  option: { minHeight: 40, minWidth: 84, paddingHorizontal: 18, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  on: { backgroundColor: colors.notte },
  label: { fontFamily: fonts.ui, fontSize: 15.5, color: colors.muto },
  labelOn: { color: colors.ocra },
});
