import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useDatePicker } from '@rehookify/datepicker';
import { CalendarDaysIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';

import Button from 'components/Button/Button';
import ClickAwayListener from 'components/ClickAwayListener';
import Input from 'components/Input/Input';
import { boxShadowClass } from 'styles/reusable';

import Calendar from './Calendar';
import { getFormattedInputDate } from './utils';
import { messages } from './messages';

export interface DatepickerProps {
  standalone?: boolean;
  defaultDates?: Date[];
  toggle?: boolean;
  shouldCloseOnSelect?: boolean;
  mode?: 'single' | 'range';
  isDouble?: boolean;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  onChange?: (dates: Date[]) => void;
  'data-testid'?: string;
  name?: string;
  label?: string;
  hint?: string;
}

export default function Datepicker({
  mode = 'single',
  shouldCloseOnSelect = true,
  toggle = false,
  standalone = false,
  defaultDates = [],
  isDouble,
  minDate,
  maxDate,
  disabled,
  name,
  label,
  hint,
  onChange,
  'data-testid': dataTestId,
}: DatepickerProps) {
  const intl = useIntl();

  const [isCalendarHidden, setIsCalendarHidden] = useState(true);
  const [selectedDates, onDatesChange] = useState<Date[]>(defaultDates);
  const [offsetDate, onOffsetChange] = useState<Date>(new Date());

  const shouldRenderTwoCalendars = isDouble && mode === 'range';

  const calendarData = useDatePicker({
    selectedDates,
    onDatesChange(date) {
      onDatesChange(date);
      onChange?.(date);

      if (shouldCloseOnSelect && !standalone) {
        const shouldClose = mode === 'single' || date.length === 2;

        setIsCalendarHidden(shouldClose);
      }
    },
    offsetDate,
    onOffsetChange,
    dates: { toggle, minDate, maxDate, mode },
    exclude: {
      day: disabled ? [0, 1, 2, 3, 4, 5, 6] : [],
    },
    calendar: {
      startDay: 1,
      offsets: shouldRenderTwoCalendars ? [1] : [0],
    },
  });

  const standaloneCalendar = (
    <div
      data-test-id={dataTestId}
      className={`flex bg-primary-gray-white rounded text-primary-gray-900 p-4 min-w-[312px] relative z-20 ${boxShadowClass}`}
    >
      <Calendar index={0} data-testid={dataTestId} {...calendarData} />
      {shouldRenderTwoCalendars && (
        <Calendar data-testid={dataTestId} index={1} className="ml-8" {...calendarData} />
      )}
    </div>
  );

  return standalone ? (
    standaloneCalendar
  ) : (
    <ClickAwayListener onClickAway={() => setIsCalendarHidden(true)}>
      <div className="relative w-full max-w-[300px]" data-testid={`${dataTestId}-wrapper`}>
        <Input
          name={name ?? 'datepicker-input'}
          data-testid={`${dataTestId}-input`}
          onFocus={() => setIsCalendarHidden(false)}
          label={
            label ??
            (mode === 'range'
              ? intl.formatMessage(messages.rangeDateLabel)
              : intl.formatMessage(messages.singleDateLabel))
          }
          iconRight={
            <Button
              isIconButton
              onClick={() => setIsCalendarHidden(false)}
              variant="ghost"
              className="p-0 bg-transparent shadow-none hover:bg-transparent"
            >
              <CalendarDaysIcon className="text-primary-gray-300 w-5 h-5" />
            </Button>
          }
          value={selectedDates.length ? getFormattedInputDate(selectedDates, mode) : ''}
          disabled={disabled}
          hint={hint}
          readOnly
        />
        <div className={clsx('absolute right-[1px]', { ['hidden']: isCalendarHidden })}>
          {standaloneCalendar}
        </div>
      </div>
    </ClickAwayListener>
  );
}
