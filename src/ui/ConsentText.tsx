import { StyleSheet, Text } from 'react-native';
import { useStrings } from '../state/strings';
import { GuideText } from './GuideText';
import { colors, fonts } from './theme';

/** L'invito a parlarne con lei, uguale al primo avvio e dalle Impostazioni. */
export function ConsentText() {
  const { consent } = useStrings().more;
  return (
    <>
      <Text style={styles.lead}>{consent.lead}</Text>
      <GuideText sections={consent.sections} />
    </>
  );
}

const styles = StyleSheet.create({
  lead: { fontFamily: fonts.fell, fontSize: 20, lineHeight: 26, color: colors.tipText, marginTop: 8 },
});
