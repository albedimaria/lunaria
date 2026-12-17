/** Palette e caratteri del «notturno botanico» (design/notturno.html). */
export const colors = {
  ink: '#0C0814',
  notte: '#1A1129',
  viola: '#6B3FA0',
  /** Viola schiarito per i segni piccoli sul fondo scuro. */
  violaChiaro: '#8552C4',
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

/** IM Fell è incorporato dal plugin expo-font; Libre Caslon si carica all'avvio (vedi `runtimeFonts`). */
export const fonts = {
  fell: 'IMFellEnglish',
  fellSC: 'IMFellEnglishSC',
  /** Testi piccoli e numeri: in IM Fell l'1 sembra una I e lo 0 una o. */
  ui: 'LibreCaslonText',
} as const;

/** Caratteri che arrivano con l'aggiornamento OTA, senza un APK nuovo. */
export const runtimeFonts = { LibreCaslonText: require('../../assets/fonts/LibreCaslonText.ttf') };
