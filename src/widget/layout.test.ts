import { dialDays } from '../domain/dial';
import { DIAL_BOX, dialMarks, dialSvg, plateSize } from '../ui/dialMarks';
import { widgetLayout } from './layout';

describe('formati del widget', () => {
  test('una riga, normale, alto', () => {
    expect(widgetLayout({ width: 330, height: 60 }).format).toBe('compact');
    expect(widgetLayout({ width: 330, height: 130 }).format).toBe('wide');
    expect(widgetLayout({ width: 330, height: 300 }).format).toBe('tall');
    // la misura proposta da Android sull'emulatore: 3 × 2 celle
    expect(widgetLayout({ width: 266, height: 224 })).toMatchObject({ format: 'tall', dial: 98 });
  });

  test('il quadrante sta sempre nello spazio', () => {
    for (let width = 250; width <= 420; width += 10) {
      for (let height = 52; height <= 480; height += 4) {
        const l = widgetLayout({ width, height });
        expect(l.dial).toBeGreaterThanOrEqual(40);
        expect(l.dial).toBeLessThanOrEqual(height - 2 * l.padding);
        expect(l.dial).toBeLessThanOrEqual(width - 2 * l.padding);
      }
    }
  });
});

describe('semi del quadrante', () => {
  test('non si toccano e restano nel disegno, anche ingrossati o con cicli lunghi', () => {
    for (const total of [21, 28, 35, 60]) {
      for (const weight of [1, 1.35, 1.7]) {
        const marks = dialMarks(dialDays(1, total, 5), weight).slice(0, -2);
        marks.forEach((m, i) => {
          const next = marks[i + 1];
          if (next) expect(Math.hypot(m.cx - next.cx, m.cy - next.cy)).toBeGreaterThan(m.r + next.r);
          expect(m.cx - m.r).toBeGreaterThanOrEqual(0);
          expect(m.cx + m.r).toBeLessThanOrEqual(DIAL_BOX);
        });
      }
    }
  });

  test('oggi è l’ultimo segno, anche nell’SVG', () => {
    const svg = dialSvg(dialDays(20, 28, 5));
    expect(svg.match(/<circle/g)).toHaveLength(29); // 27 giorni più i due cerchi di oggi
    expect(svg).not.toMatch(/NaN|undefined/);
    expect(svg.lastIndexOf('#D8A93B')).toBeGreaterThan(svg.lastIndexOf('#8F80AE'));
  });

  test('la tavola sta dentro l’anello', () => {
    for (const ratio of [0.6, 0.87]) {
      const { width, height } = plateSize(340, ratio);
      expect(Math.hypot(width, height) / 2).toBeLessThan(140);
    }
  });
});
