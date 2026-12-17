/** Palette e caratteri del «notturno botanico» (design/notturno.html). */
export const colors = {
  ink: '#0C0814',
  notte: '#1A1129',
  viola: '#6B3FA0',
  ocra: '#D8A93B',
  osso: '#EDEBF2',
  verde: '#3F6B4E',
  /** Testo secondario. */
  muto: '#8F80AE',
  /** Filetti e bordi. */
  filo: '#3A2C52',
  /** Testo dei consigli. */
  tipText: '#E2DDEB',
  /** Numeri dei giorni nel calendario. */
  day: '#D9D2E8',
  dayOut: '#82749B',
  tabOff: '#8A7DA6',
  divider: '#2A1F3D',
  dim: 'rgba(5,3,10,0.8)',
} as const;

/** Nomi dei file .ttf incorporati dal plugin expo-font. */
export const fonts = {
  fell: 'IMFellEnglish',
  fellSC: 'IMFellEnglishSC',
  /** Testi dell'interfaccia: lo stesso IM Fell dei titoli, al posto di Figtree. */
  ui: 'IMFellEnglish',
  uiMedium: 'IMFellEnglish',
  uiSemi: 'IMFellEnglishSC',
} as const;
