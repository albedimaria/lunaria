import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import { startCycle } from '../domain/actions';
import { EMPTY_STATE, type AppState } from '../domain/types';
import { CalendarView } from './CalendarView';

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

// il primo test carica tutto React Native: su una macchina occupata i 5 secondi di default non bastano
jest.setTimeout(30_000);

const TODAY = '2026-12-17';

function Harness({ onState }: { onState: (s: AppState) => void }) {
  const [state, setState] = useState<AppState>(startCycle(EMPTY_STATE, '2026-12-05'));
  return (
    <CalendarView
      state={state}
      today={TODAY}
      update={(f) => {
        setState((s) => {
          const next = f(s);
          onState(next);
          return next;
        });
      }}
    />
  );
}

describe('calendario: pressione lunga', () => {
  test('tenendo premuto un giorno segna il rapporto, di nuovo lo toglie', async () => {
    let last: AppState = EMPTY_STATE;
    await render(<Harness onState={(s) => (last = s)} />);
    const day = screen.getByTestId('day-2026-12-11');
    expect(screen.queryByTestId('intimacy-2026-12-11')).toBeNull();

    await fireEvent(day, 'longPress');
    expect(screen.getByTestId('intimacy-2026-12-11')).toBeTruthy();
    expect(last.days).toEqual([{ date: '2026-12-11', mood: null, intimacy: true }]);

    await fireEvent(screen.getByTestId('day-2026-12-11'), 'longPress');
    expect(screen.queryByTestId('intimacy-2026-12-11')).toBeNull();
    expect(last.days).toEqual([]);
  });

  test('i giorni futuri non si segnano', async () => {
    let last: AppState | null = null;
    await render(<Harness onState={(s) => (last = s)} />);
    await fireEvent(screen.getByTestId('day-2026-12-20'), 'longPress');
    expect(last).toBeNull();
    expect(screen.queryByTestId('intimacy-2026-12-20')).toBeNull();
  });

  test('toccando un giorno si apre il foglio del giorno', async () => {
    await render(<Harness onState={() => {}} />);
    await fireEvent.press(screen.getByTestId('day-2026-12-17'));
    expect(screen.getByTestId('day-sheet')).toBeTruthy();
    expect(screen.getByText('Giovedì 17')).toBeTruthy();
  });

  test('nel foglio del giorno si segnano e si tolgono i segnali', async () => {
    let last: AppState = EMPTY_STATE;
    await render(<Harness onState={(s) => (last = s)} />);
    await fireEvent.press(screen.getByTestId('day-2026-12-11'));

    await fireEvent.press(screen.getByTestId('signal-dolori'));
    await fireEvent.press(screen.getByTestId('signal-sonno'));
    expect(last.days).toEqual([{ date: '2026-12-11', mood: null, intimacy: false, signals: ['dolori', 'sonno'] }]);
    expect(screen.getByTestId('signal-dolori').props.accessibilityState).toMatchObject({ checked: true });

    await fireEvent.press(screen.getByTestId('signal-dolori'));
    await fireEvent.press(screen.getByTestId('signal-sonno'));
    expect(last.days).toEqual([]);
  });
});
