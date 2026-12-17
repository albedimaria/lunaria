import type { Insight } from '../domain/insights';
import type { Phase } from '../domain/types';
import { MOOD_LABEL } from '../ui/labels';

/** Come si chiama una fase in una frase sull'umore. */
const PHASE_WHEN: Record<Phase, string> = {
  mestruale: 'Nei giorni del ciclo',
  follicolare: 'Dopo il ciclo',
  ovulazione: 'Intorno all’ovulazione',
  luteale: 'Nella seconda metà del ciclo',
  premestruale: 'Nei giorni prima del ciclo',
};

export interface InsightText {
  title: string;
  detail: string;
}

export function insightText(i: Insight): InsightText {
  switch (i.kind) {
    case 'regular':
      return { title: 'Cicli regolari', detail: `Negli ultimi ${i.cycles} cicli la durata media è di ${i.average} giorni.` };
    case 'irregular':
      return { title: 'Cicli variabili', detail: `Negli ultimi ${i.cycles} cicli la durata va da ${i.min} a ${i.max} giorni.` };
    case 'period':
      return { title: 'Mestruazione', detail: `Dura in media ${i.average} giorni.` };
    case 'phaseMood': {
      const n = Math.round(i.share * i.count);
      return {
        title: `${PHASE_WHEN[i.phase]}`,
        detail: `È stata ${MOOD_LABEL[i.mood]} ${n} volte su ${i.count}.`,
      };
    }
  }
}

export const INSIGHTS_EMPTY = 'Le ricorrenze compaiono dopo tre cicli e qualche umore segnato.';
