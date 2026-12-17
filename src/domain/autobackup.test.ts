import { autoBackupDate, autoBackupDates, autoBackupName, backupsToPrune, isBackupDue } from './autobackup';

describe('backup automatico', () => {
  test('nome del file e data', () => {
    expect(autoBackupName('2026-12-17')).toBe('lunaria-auto-2026-12-17.json');
    expect(autoBackupDate('lunaria-auto-2026-12-17.json')).toBe('2026-12-17');
    expect(autoBackupDate('lunaria-2026-12-17.json')).toBeNull();
    expect(autoBackupDate('lunaria-auto-2026-13-01.json')).toBeNull();
  });

  test('una copia a settimana', () => {
    expect(isBackupDue([], '2026-12-17')).toBe(true);
    expect(isBackupDue(['lunaria-auto-2026-12-11.json'], '2026-12-17')).toBe(false);
    expect(isBackupDue(['lunaria-auto-2026-12-10.json'], '2026-12-17')).toBe(true);
    expect(isBackupDue(['altro.json', 'lunaria-auto-2026-12-16.json', 'lunaria-auto-2026-11-01.json'], '2026-12-17')).toBe(false);
  });

  test('rotazione: restano le ultime quattro', () => {
    const names = ['2026-11-05', '2026-11-12', '2026-11-19', '2026-11-26', '2026-12-03', '2026-12-10'].map(autoBackupName);
    expect(backupsToPrune([...names, 'altro.json'])).toEqual([autoBackupName('2026-11-12'), autoBackupName('2026-11-05')]);
    expect(backupsToPrune(names.slice(0, 3))).toEqual([]);
    expect(autoBackupDates(names)[0]).toBe('2026-12-10');
  });
});
