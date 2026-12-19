import type { Signal } from '../domain/types';

/** Etichetta del segnale nei chip. */
export const SIGNAL_LABEL: Record<Signal, string> = {
  dolori: 'Dolori',
  testa: 'Mal di testa',
  stanchezza: 'Stanchezza',
  sonno: 'Sonno agitato',
  gonfiore: 'Gonfiore',
};

/** Il segnale dentro una frase, in minuscolo. */
export const SIGNAL_PHRASE: Record<Signal, string> = {
  dolori: 'dolori',
  testa: 'mal di testa',
  stanchezza: 'stanchezza',
  sonno: 'sonno agitato',
  gonfiore: 'gonfiore',
};
