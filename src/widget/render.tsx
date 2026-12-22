import { stringsFor } from '../content';
import { localISODate, type ISODate } from '../domain/date';
import { dialDays } from '../domain/dial';
import { summarize } from '../domain/summary';
import { tipText } from '../domain/tips';
import type { AppState } from '../domain/types';
import { LunariaWidget } from './LunariaWidget';
import type { WidgetSize } from './layout';

export const WIDGET_NAME = 'Lunaria';

/** `size` arriva da Android: il widget si disegna per lo spazio che ha. */
export function renderWidgetFor(state: AppState, size: WidgetSize, today: ISODate = localISODate()) {
  const strings = stringsFor(state.settings);
  const { day, prediction, tip } = summarize(state, today, strings.tips);
  return (
    <LunariaWidget
      text={tip ? tipText(tip, state.notes) : strings.widget.empty}
      cycle={
        day
          ? { days: dialDays(day.cycleDay, prediction.cycleLength, day.periodLength, state.settings.hormonal), phase: day.phase, value: day.reading.value }
          : null
      }
      size={{ width: size.width, height: size.height }}
    />
  );
}
