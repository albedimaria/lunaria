import type { Insight } from '../domain/insights';
import type { Phase } from '../domain/types';
import { dayMonth, MOOD_LABEL } from '../ui/labels';
import { SIGNAL_PHRASE } from './signals';

/** Come si chiama una fase in una frase sull'umore. */
const PHASE_WHEN: Record<Phase, string> = {
  mestruale: 'Nei giorni del ciclo',
  follicolare: 'Dopo il ciclo',
  ovulazione: 'Intorno all’ovulazione',
  luteale: 'Nella seconda metà del ciclo',
  premestruale: 'Nei giorni prima del ciclo',
};

/** «il 17 dicembre», ma «l’8 marzo», «l’11 marzo» e «l’1 marzo». */
function withArticle(date: string): string {
  return /^(1|8|11) /.test(date) ? `l’${date}` : `il ${date}`;
}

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
    case 'anomaly':
      return {
        title: i.direction === 'long' ? 'Ciclo più lungo del solito' : 'Ciclo più corto del solito',
        detail: `Il ciclo iniziato ${withArticle(dayMonth(i.start))} è durato ${i.length} giorni; di solito ne dura ${i.average}.`,
      };
    case 'phaseSignal':
      return {
        title: PHASE_WHEN[i.phase],
        detail: `Hai segnato ${SIGNAL_PHRASE[i.signal]} in ${i.count} giorni, in ${i.cycles} cicli diversi.`,
      };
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
