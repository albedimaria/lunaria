import { Platform } from 'react-native';
import { requestWidgetUpdate } from 'react-native-android-widget';
import type { ISODate } from '../domain/date';
import type { AppState } from '../domain/types';
import { renderWidgetFor, WIDGET_NAME } from './render';

export async function updateWidget(state: AppState, today: ISODate): Promise<void> {
  if (Platform.OS !== 'android') return;
  await requestWidgetUpdate({ widgetName: WIDGET_NAME, renderWidget: (info) => renderWidgetFor(state, today, info.height) });
}
