import { startCycle, toggleSignal } from '../domain/actions';
import { EMPTY_STATE } from '../domain/types';
import { withDayEntry } from './dayEdit';

const DAY = '2026-12-11';
const base = startCycle(EMPTY_STATE, '2026-12-05');

test('salva insieme umore e segnali, togliendo quelli deselezionati', () => {
  const before = toggleSignal(toggleSignal(base, DAY, 'dolori'), DAY, 'testa');
  const after = withDayEntry(before, DAY, 'stanca', ['testa', 'sonno']);
  const log = after.days.find((d) => d.date === DAY);
  expect(log?.mood).toBe('stanca');
  expect([...(log?.signals ?? [])].sort()).toEqual(['sonno', 'testa']);
});

test('senza cambiamenti lo stato dei segnali resta com’era', () => {
  const before = toggleSignal(base, DAY, 'gonfiore');
  expect(withDayEntry(before, DAY, null, ['gonfiore']).days).toEqual(before.days);
});

test('tolto tutto, il giorno non resta segnato', () => {
  const before = withDayEntry(base, DAY, 'serena', ['dolori']);
  expect(withDayEntry(before, DAY, null, []).days.filter((d) => d.date === DAY && (d.mood || d.signals?.length))).toEqual([]);
});
