import { planNotifications } from '../domain/notifications';
import { LANGUAGES, type Language } from '../domain/language';
import { startCycle } from '../domain/actions';
import { DEFAULT_SETTINGS, EMPTY_STATE, type AppState } from '../domain/types';
import { STRINGS } from './index';

/** Argomenti plausibili per qualunque funzione del catalogo: bastano a farle scrivere un testo. */
const SAMPLES: Record<string, unknown[]> = {
  joinLabels: [['a', 'b']],
  insight: [{ kind: 'period', average: 5 }],
  chart: [[28, 29]],
  monthName: [12],
  decimal: [1.5],
  monthShort: [12],
};

/** Il catalogo come elenco «percorso: testo», con le funzioni già chiamate. */
function flatten(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (typeof value === 'function') {
    const key = path.split('.').pop()!;
    const isDate = path.split('.').length === 1 && key !== 'insight';
    const args = SAMPLES[key] ?? (isDate ? ['2026-12-17', '2026-12-19'] : [2, 3, 4]);
    return flatten(value(...args), path);
  }
  if (Array.isArray(value)) return value.flatMap((v, i) => flatten(v, `${path}.${i}`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => flatten(v, path ? `${path}.${k}` : k));
  }
  return [];
}

const keys = (l: Language) => flatten(STRINGS[l]).map(([k]) => k).sort();

describe('cataloghi delle tre lingue', () => {
  test('stesse chiavi, stesso numero di testi', () => {
    expect(keys('en')).toEqual(keys('it'));
    expect(keys('es')).toEqual(keys('it'));
  });

  test.each(LANGUAGES)('%s: nessun testo vuoto o con pezzi mancanti', (l) => {
    for (const [k, text] of flatten(STRINGS[l])) {
      expect([k, text.trim()]).not.toEqual([k, '']);
      expect([k, text]).not.toEqual([k, expect.stringMatching(/undefined|NaN|\[object/)]);
    }
  });

  test('i consigli cambiano testo, non id, fascia o fasi: i voti restano validi', () => {
    const shape = (l: Language) => STRINGS[l].tips.map(({ text, withNote, ...rest }) => ({ ...rest, field: withNote?.field }));
    expect(shape('en')).toEqual(shape('it'));
    expect(shape('es')).toEqual(shape('it'));
  });

  test.each(['en', 'es'] as const)('%s: consigli brevi, unici, con il punto finale', (l) => {
    const { tips } = STRINGS[l];
    expect(new Set(tips.map((t) => t.text)).size).toBe(tips.length);
    for (const t of tips) {
      expect(t.text.length).toBeLessThanOrEqual(90);
      expect(t.text).toMatch(/\.$/);
      if (t.withNote) {
        expect(t.withNote.text.split('{nota}')).toHaveLength(2);
        expect(t.withNote.text).toMatch(/\.$/);
      }
    }
  });

  test('spagnolo della Colombia: niente «vosotros» né lessico di Spagna', () => {
    for (const [, text] of flatten(STRINGS.es)) {
      expect(text).not.toMatch(/(?<!\p{L})(vosotr[oa]s|vuestr[oa]s?|os|móvil|ordenador|coged?|vale)(?!\p{L})|(áis|(?<!diecis)éis)(?!\p{L})/iu);
    }
  });

  test('spagnolo: domande ed esclamazioni aperte', () => {
    for (const [, text] of flatten(STRINGS.es)) {
      expect(text.includes('¿')).toBe(text.includes('?'));
      expect(text.includes('¡')).toBe(text.includes('!'));
    }
  });

  test('nessun residuo di italiano', () => {
    for (const l of ['en', 'es'] as const) {
      for (const [, text] of flatten(STRINGS[l])) {
        expect(text.replace('{nota}', '')).not.toMatch(/\b(giorn[oi]|ciclo previsto|della|oggi|stasera|segna|il|che)\b/i);
      }
    }
  });
});

test('ogni fase ha la sua pianta', () => {
  expect(LANGUAGES.map((l) => STRINGS[l].plants)).toEqual([
    { mestruale: 'Papavero', follicolare: 'Lunaria', ovulazione: 'Belladonna', luteale: 'Mandragora', premestruale: 'Aconito' },
    { mestruale: 'Poppy', follicolare: 'Lunaria', ovulazione: 'Belladonna', luteale: 'Mandrake', premestruale: 'Monkshood' },
    { mestruale: 'Amapola', follicolare: 'Lunaria', ovulazione: 'Belladona', luteale: 'Mandrágora', premestruale: 'Acónito' },
  ]);
});

describe('plurali e date', () => {
  test('uno e molti', () => {
    expect(LANGUAGES.map((l) => STRINGS[l].common.days(1))).toEqual(['1 giorno', '1 day', '1 día']);
    expect(LANGUAGES.map((l) => STRINGS[l].common.days(5))).toEqual(['5 giorni', '5 days', '5 días']);
    expect(STRINGS.en.today.nextCycle(-1, false)).toBe('Period 1 day late');
    expect(STRINGS.en.today.nextCycle(-2, false)).toBe('Period 2 days late');
    expect(STRINGS.es.today.nextCycle(-1, false)).toContain('1 día');
    expect(STRINGS.es.today.nextCycle(-1, false)).not.toContain('días');
  });

  test('italiano: singolare e plurale anche nella stessa frase', () => {
    const { settings, history } = STRINGS.it;
    expect(settings.importText(1, 1)).toContain('Contiene 1 ciclo e 1 giorno segnato.');
    expect(settings.importText(1, 5)).toContain('Contiene 1 ciclo e 5 giorni segnati.');
    expect(settings.importText(8, 1)).toContain('Contiene 8 cicli e 1 giorno segnato.');
    expect(settings.restoreText('22/12/2026', 1, 5)).toContain('contiene 1 ciclo e 5 giorni segnati.');
    expect(history.monthSummary('dic', 1)).toBe('dic: 1 giorno di ciclo');
    expect(history.monthSummary('dic', 5)).toBe('dic: 5 giorni di ciclo');
  });

  test('giorno e mese', () => {
    expect(LANGUAGES.map((l) => STRINGS[l].dayMonth('2026-12-17'))).toEqual(['17 dicembre', '17 December', '17 de diciembre']);
    expect(LANGUAGES.map((l) => STRINGS[l].weekdayName('2026-12-17'))).toEqual(['Giovedì', 'Thursday', 'Jueves']);
    expect(STRINGS.en.numericDate('2026-04-03')).toBe('3 Apr 2026');
  });

  test('la settimana comincia di lunedì in tutte le lingue', () => {
    expect(LANGUAGES.map((l) => STRINGS[l].weekdayInitials.join(''))).toEqual(['LMMGVSD', 'MTWTFSS', 'LMMJVSD']);
  });

  test('più date nello stesso giorno', () => {
    expect(LANGUAGES.map((l) => STRINGS[l].notifications.joinLabels(['a', 'b']))).toEqual(['a e b', 'a and b', 'a y b']);
    // «y» diventa «e» davanti al suono i
    expect(STRINGS.es.notifications.joinLabels(['cena', 'Inés'])).toBe('cena e Inés');
  });
});

describe('notifiche nelle altre lingue', () => {
  const FORBIDDEN = {
    en: /\d|\bday \w+ of|cycle|phase|ovulat|menstru|luteal|follicular/i,
    es: /\d|ciclo|\bfase|ovulaci|menstru|l[uú]te|folicular/i,
  };

  test.each(['en', 'es'] as const)('%s: una frase, senza giorno del ciclo, fase o pianta', (l) => {
    const { notifications: n, plants } = STRINGS[l];
    const all = [...Object.values(n.band).flat(), ...n.arriving, n.arrivingWithSupplies, n.lateFirst, ...n.late, n.dateSoon, n.giftSoon, n.moonSoon, n.moonSoonWithNote, n.discreet];
    for (const body of all) {
      expect(body).not.toMatch(FORBIDDEN[l]);
      for (const p of Object.values(plants)) expect(body.toLowerCase()).not.toContain(p.toLowerCase());
      expect(body.replace(/\.$/, '')).not.toMatch(/[.!?]/);
    }
  });

  test('il piano non dipende dalla lingua: stessi giorni, testi diversi', () => {
    const s: AppState = { ...startCycle(EMPTY_STATE, '2026-12-05'), settings: { ...DEFAULT_SETTINGS, onboarded: true, daily: true } };
    const plans = LANGUAGES.map((l) => planNotifications(s, '2026-12-17', STRINGS[l].notifications));
    const shape = (p: (typeof plans)[number]) => p.map((n) => [n.date, n.kind, n.hour]);
    expect(plans[0].length).toBeGreaterThan(0);
    expect(shape(plans[1])).toEqual(shape(plans[0]));
    expect(shape(plans[2])).toEqual(shape(plans[0]));
    plans[0].forEach((n, i) => expect(new Set(plans.map((p) => p[i].body)).size).toBe(3));
  });
});
