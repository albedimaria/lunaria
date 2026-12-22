import { DEFAULT_SETTINGS, EMPTY_STATE } from './types';
import { parseBackup, serialize } from './backup';
import { isLanguageSetting, resolveLanguage } from './language';

const auto = (timeZone: string, locale: string) => resolveLanguage('auto', { timeZone, locale });

describe('scelta della lingua', () => {
  test.each([
    'America/Bogota', 'America/Mexico_City', 'America/Tijuana', 'America/Lima', 'America/Santiago', 'America/Caracas',
    'America/Argentina/Buenos_Aires', 'America/Argentina/Ushuaia', 'America/Buenos_Aires', 'America/Montevideo',
    'America/Guayaquil', 'America/La_Paz', 'America/Asuncion', 'America/Panama', 'America/Costa_Rica', 'America/Havana',
    'America/Santo_Domingo', 'America/Guatemala', 'America/El_Salvador', 'America/Tegucigalpa', 'America/Managua',
    'America/Puerto_Rico', 'Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta', 'Pacific/Easter', 'Pacific/Galapagos',
  ])('%s: spagnolo, qualunque sia la lingua del telefono', (tz) => {
    expect(auto(tz, 'en-US')).toBe('es');
    expect(auto(tz, 'it-IT')).toBe('es');
  });

  test('Italia: italiano', () => {
    expect(auto('Europe/Rome', 'en-US')).toBe('it');
    expect(auto('Europe/Rome', 'es-CO')).toBe('it');
  });

  test('altrove: la lingua del telefono se c’è, altrimenti inglese', () => {
    expect(auto('America/New_York', 'en-US')).toBe('en');
    expect(auto('America/New_York', 'es-US')).toBe('es');
    expect(auto('Europe/London', 'it-IT')).toBe('it');
    expect(auto('Europe/Paris', 'fr-FR')).toBe('en');
    expect(auto('America/Sao_Paulo', 'pt-BR')).toBe('en');
  });

  test('fuso o lingua mancanti: inglese, senza errori', () => {
    expect(auto('', '')).toBe('en');
    expect(auto('UTC', 'IT')).toBe('it');
    expect(auto('GMT', 'es_CO')).toBe('es');
  });

  test('la scelta manuale prevale sempre', () => {
    for (const l of ['it', 'en', 'es'] as const) {
      expect(resolveLanguage(l, { timeZone: 'America/Bogota', locale: 'it-IT' })).toBe(l);
      expect(resolveLanguage(l, { timeZone: 'Europe/Rome', locale: 'es-CO' })).toBe(l);
    }
  });

  test('valori accettati', () => {
    for (const v of ['auto', 'it', 'en', 'es']) expect(isLanguageSetting(v)).toBe(true);
    for (const v of ['fr', '', null, undefined, 1]) expect(isLanguageSetting(v)).toBe(false);
  });
});

describe('lingua e backup', () => {
  const withLanguage = (language: unknown) => JSON.stringify({ ...JSON.parse(serialize(EMPTY_STATE)), settings: { ...DEFAULT_SETTINGS, language } });

  test('la scelta fa il giro completo', () => {
    const s = { ...EMPTY_STATE, settings: { ...DEFAULT_SETTINGS, language: 'es' as const } };
    expect(parseBackup(serialize(s)).settings.language).toBe('es');
  });

  test('backup di prima della 1.5, senza lingua: automatica', () => {
    expect(parseBackup(withLanguage(undefined)).settings.language).toBe('auto');
  });

  test('lingua sconosciuta: automatica, il resto si importa', () => {
    expect(parseBackup(withLanguage('fr')).settings.language).toBe('auto');
  });

  test('il file è lo stesso in ogni lingua: umori, segnali e voti sono id', () => {
    const base = {
      ...EMPTY_STATE,
      days: [{ date: '2026-12-10', mood: 'stanca' as const, intimacy: false, signals: ['dolori' as const] }],
    };
    const file = (language: 'it' | 'en' | 'es') => {
      const { days, votes, cycles } = JSON.parse(serialize({ ...base, settings: { ...DEFAULT_SETTINGS, language } }));
      return { days, votes, cycles };
    };
    expect(file('en')).toEqual(file('it'));
    expect(file('es')).toEqual(file('it'));
  });
});
