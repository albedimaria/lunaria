import { resolveLanguage, type DeviceRegion, type Language, type LanguageSetting } from '../domain/language';
import { en } from './en';
import { es } from './es';
import { it, type Strings } from './it';

export type { Strings } from './it';

export const STRINGS: Record<Language, Strings> = { it, en, es };

/** Fuso e lingua del telefono, senza rete né permessi. Hermes li rilegge a ogni chiamata. */
export function deviceRegion(): DeviceRegion {
  const { timeZone, locale } = Intl.DateTimeFormat().resolvedOptions();
  return { timeZone: timeZone ?? '', locale: locale ?? '' };
}

export function currentLanguage(setting: LanguageSetting): Language {
  return resolveLanguage(setting, deviceRegion());
}

/** I testi da usare fuori dalle schermate: notifiche e widget. Nelle schermate c'è `useStrings`. */
export function stringsFor(settings: { language: LanguageSetting }): Strings {
  return STRINGS[currentLanguage(settings.language)];
}
