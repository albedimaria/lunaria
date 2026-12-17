import type { NotificationResponse } from 'expo-notifications';
import { EMPTY_STATE, type AppState } from '../domain/types';
import { setLiveUpdate } from '../state/live';
import { handleBackgroundResponse } from './background';

let mockStored: AppState;
const mockDismiss = jest.fn(async (_id: string) => {});
jest.mock('expo-notifications', () => ({ dismissNotificationAsync: (id: string) => mockDismiss(id), registerTaskAsync: async () => null }));
jest.mock('expo-task-manager', () => ({ defineTask: () => {} }));
jest.mock('../db/expo', () => ({ openDb: async () => ({}) }));
jest.mock('../db/repository', () => ({
  loadState: async () => mockStored,
  saveState: async (_: unknown, s: AppState) => {
    mockStored = s;
  },
}));
jest.mock('../widget/update', () => ({ updateWidget: async () => {} }));

const mood = (action: string) =>
  ({
    actionIdentifier: action,
    notification: { request: { identifier: 'band-2026-12-16', content: { data: { date: '2026-12-16' } } } },
  }) as unknown as NotificationResponse;

beforeEach(() => {
  mockStored = EMPTY_STATE;
  mockDismiss.mockClear();
});
afterEach(() => setLiveUpdate(null));

test('app chiusa: l’umore finisce nel database e la notifica sparisce', async () => {
  await handleBackgroundResponse(mood('mood-stanca'));
  expect(mockStored.days).toEqual([{ date: '2026-12-16', mood: 'stanca', intimacy: false }]);
  expect(mockDismiss).toHaveBeenCalledWith('band-2026-12-16');
});

test('app in sottofondo: passa dallo stato in memoria, non dal database', async () => {
  let live: AppState = { ...EMPTY_STATE, cycles: [{ start: '2026-12-01', end: null }] };
  setLiveUpdate(async (f) => {
    live = f(live);
  });
  await handleBackgroundResponse(mood('mood-serena'));
  expect(live.days).toEqual([{ date: '2026-12-16', mood: 'serena', intimacy: false }]);
  expect(live.cycles).toHaveLength(1);
  expect(mockStored).toBe(EMPTY_STATE);
});

test('«Non ancora»: toglie la notifica e non cambia i dati', async () => {
  await handleBackgroundResponse(mood('period-not-yet'));
  expect(mockStored).toBe(EMPTY_STATE);
  expect(mockDismiss).toHaveBeenCalled();
});
