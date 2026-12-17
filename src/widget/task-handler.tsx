import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { loadState } from '../db/repository';
import { openDb } from '../db/expo';
import { renderWidgetFor } from './render';

/** Gira in background quando Android chiede di disegnare il widget. */
export async function widgetTaskHandler(props: WidgetTaskHandlerProps): Promise<void> {
  switch (props.widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED': {
      const state = await loadState(await openDb());
      props.renderWidget(renderWidgetFor(state, undefined, props.widgetInfo.height));
      break;
    }
    default:
      break;
  }
}
