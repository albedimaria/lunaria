import type { NotificationResponse } from 'expo-notifications';
import { EMPTY_STATE } from '../domain/types';
import { ACTION_STARTED, isOverdue, stateAfterResponse } from './notifications';

function response(actionIdentifier: string, data: Record<string, unknown> = {}): NotificationResponse {
  return {
    actionIdentifier,
    notification: { request: { identifier: 'band-2026-12-17', content: { data } } },
  } as unknown as NotificationResponse;
}

describe('azioni delle notifiche', () => {
  test('«È iniziato» registra il ciclo oggi', () => {
    expect(stateAfterResponse(EMPTY_STATE, response(ACTION_STARTED), '2026-12-17')?.cycles).toEqual([
      { start: '2026-12-17', end: null },
    ]);
  });

  test('un umore si salva nel giorno della notifica, anche se la risposta arriva dopo', () => {
    const s = stateAfterResponse(EMPTY_STATE, response('mood-serena', { date: '2026-12-16' }), '2026-12-17');
    expect(s?.days).toEqual([{ date: '2026-12-16', mood: 'serena', intimacy: false }]);
  });

  test('umore non previsto o tocco sulla notifica: niente cambia', () => {
    expect(stateAfterResponse(EMPTY_STATE, response('mood-felice'), '2026-12-17')).toBeNull();
    expect(stateAfterResponse(EMPTY_STATE, response('expo.modules.notifications.actions.DEFAULT'), '2026-12-17')).toBeNull();
  });
});

test('riprogrammando, resta la notifica di oggi scaduta e non ancora consegnata', () => {
  const at = (h: number, m = 0) => new Date(2026, 11, 17, h, m).getTime();
  expect(isOverdue('daily-2026-12-17', 18, at(18, 20))).toBe(true);
  expect(isOverdue('daily-2026-12-17', 18, at(17, 59))).toBe(false);
  expect(isOverdue('daily-2026-12-18', 18, at(18, 20))).toBe(false);
  expect(isOverdue('prova', 18, at(18, 20))).toBe(false);
});
