/** Lingue dell'interfaccia. */
export type Language = 'it' | 'en' | 'es';

export const LANGUAGES: readonly Language[] = ['it', 'en', 'es'];

/** Scelta salvata nelle impostazioni: `auto` segue il telefono. */
export type LanguageSetting = 'auto' | Language;

export function isLanguageSetting(x: unknown): x is LanguageSetting {
  return x === 'auto' || LANGUAGES.includes(x as Language);
}

const ITALIAN_ZONES = new Set(['Europe/Rome', 'Europe/San_Marino', 'Europe/Vatican']);

/** Fusi dei paesi in cui lo spagnolo è lingua ufficiale, compresi i nomi vecchi del database IANA. */
const SPANISH_ZONES = new Set([
  // Spagna e Guinea Equatoriale
  'Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta', 'Africa/Malabo',
  // Messico
  'America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey', 'America/Matamoros',
  'America/Chihuahua', 'America/Ciudad_Juarez', 'America/Ojinaga', 'America/Mazatlan', 'America/Bahia_Banderas',
  'America/Hermosillo', 'America/Tijuana', 'America/Ensenada', 'America/Santa_Isabel',
  // America centrale e Caraibi
  'America/Guatemala', 'America/El_Salvador', 'America/Tegucigalpa', 'America/Managua', 'America/Costa_Rica',
  'America/Panama', 'America/Havana', 'America/Santo_Domingo', 'America/Puerto_Rico', 'Cuba',
  // America del Sud
  'America/Bogota', 'America/Caracas', 'America/Guayaquil', 'Pacific/Galapagos', 'America/Lima', 'America/La_Paz',
  'America/Santiago', 'America/Punta_Arenas', 'America/Coyhaique', 'Pacific/Easter', 'America/Asuncion',
  'America/Montevideo', 'America/Buenos_Aires', 'America/Catamarca', 'America/Cordoba', 'America/Rosario',
  'America/Jujuy', 'America/Mendoza',
]);
const SPANISH_PREFIXES = ['America/Argentina/', 'Mexico/', 'Chile/'];

function zoneLanguage(timeZone: string): Language | null {
  if (ITALIAN_ZONES.has(timeZone)) return 'it';
  if (SPANISH_ZONES.has(timeZone) || SPANISH_PREFIXES.some((p) => timeZone.startsWith(p))) return 'es';
  return null;
}

/** Quello che il telefono dice di sé. */
export interface DeviceRegion {
  /** Fuso IANA, come `America/Bogota`. */
  timeZone: string;
  /** Lingua del telefono, come `en-US` o `es_CO`. */
  locale: string;
}

/**
 * La scelta manuale prevale. In automatico decide il fuso: Italia → italiano, paesi
 * ispanofoni → spagnolo. Altrove vale la lingua del telefono, se è tra le tre, altrimenti l'inglese.
 */
export function resolveLanguage(setting: LanguageSetting, device: DeviceRegion): Language {
  if (setting !== 'auto') return setting;
  const byZone = zoneLanguage(device.timeZone);
  if (byZone) return byZone;
  const phone = device.locale.toLowerCase().split(/[-_]/)[0] as Language;
  return LANGUAGES.includes(phone) ? phone : 'en';
}
