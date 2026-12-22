import { createContext, useContext } from 'react';
import { STRINGS, type Strings } from '../content';

/** I testi nella lingua scelta. Li fornisce AppProvider; senza, valgono quelli italiani. */
export const StringsContext = createContext<Strings>(STRINGS.it);

export function useStrings(): Strings {
  return useContext(StringsContext);
}
