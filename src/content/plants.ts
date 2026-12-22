import type { Phase } from '../domain/types';

export interface PlantNote {
  /** Nome botanico della tavola (vedi CREDITS.md). */
  latin: string;
  /** Un fatto sulla pianta, in una frase. */
  fact: string;
  /** I giorni che la pianta segna, in breve, per l'elenco delle piante del ciclo. */
  days: string;
}

/** Scheda della pianta: si apre toccando la tavola o il nome in Oggi. */
export const PLANT_NOTE: Record<Phase, PlantNote> = {
  mestruale: {
    latin: 'Papaver somniferum',
    fact: 'Dal papavero da oppio si ricavano da secoli calmanti e antidolorifici.',
    days: 'ciclo',
  },
  follicolare: {
    latin: 'Lunaria annua',
    fact: 'La lunaria deve il nome ai frutti, dischi chiari che ricordano la luna.',
    days: 'dopo il ciclo',
  },
  ovulazione: {
    latin: 'Atropa belladonna',
    fact: 'Nel Rinascimento il succo di belladonna si usava per dilatare le pupille.',
    days: 'ovulazione',
  },
  luteale: {
    latin: 'Mandragora officinarum',
    fact: 'La radice della mandragora ricorda una figura umana e in antichità si usava come sonnifero.',
    days: 'seconda metà',
  },
  premestruale: {
    latin: 'Aconitum napellus',
    fact: 'L’aconito fiorisce in montagna a fine estate ed è tra le piante più velenose d’Europa.',
    days: 'prima del ciclo',
  },
};
