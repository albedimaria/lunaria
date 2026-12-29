import { useStrings } from '../src/state/strings';
import { ConsentText } from '../src/ui/ConsentText';
import { SubScreen } from '../src/ui/SubScreen';

/** La pagina sul consenso, riletta dalle Impostazioni. */
export default function ConsentScreen() {
  const t = useStrings();
  return (
    <SubScreen title={t.more.consent.title} testID="consent">
      <ConsentText />
    </SubScreen>
  );
}
