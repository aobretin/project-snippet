import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import { DPData, DPPropGetters } from '@rehookify/datepicker';
import Button from 'components/Button/Button';
import { getDayClassName } from './utils';
import Select from 'components/Select/Select';
import { Option } from '@material-tailwind/react';

export interface CalendarProps {
  data: DPData;
  propGetters: DPPropGetters;
  index: number;
  className?: string;
  'data-testid'?: string;
}

export default function Calendar({
  data,
  propGetters,
  index,
  className,
  'data-testid': dataTestId,
}: CalendarProps) {
  const { weekDays, calendars, months, years } = data;
  const { dayButton, addOffset, subtractOffset, monthButton, yearButton } = propGetters;
  const { month, year, days } = calendars[index];

  const mappedMonths = months.map(({ month: mappedMonth }) => ({
    label: mappedMonth,
    value: mappedMonth,
  }));

  const mappedYears = years.map(({ year: mappedYear }) => ({
    label: mappedYear,
    value: mappedYear,
  }));

  const pickerHeaderActions = (
    <div className="flex justify-between">
      <Button
        {...subtractOffset({ months: 1 })}
        variant="ghost"
        className="p-0 hover:bg-transparent active:bg-transparent"
        isIconButton
        ripple={false}
      >
        <ChevronLeftIcon className="h-6 w-6 text-primary-gray-300" strokeWidth={2} />
      </Button>

      <div className="flex items-center text-[14px] -mt-[10px]">
        <div className="mr-2">
          <Select size="small" label="" value={month} className="min-w-[120px] border-none">
            {({ getCorrectOptionClasses }) =>
              mappedMonths.map(({ label, value }) => {
                const newMonth = months.find(({ month: m }) => m === value) ?? months[0];

                return (
                  <Option
                    className={getCorrectOptionClasses(value)}
                    key={value}
                    value={value}
                    {...monthButton(newMonth)}
                  >
                    {label}
                  </Option>
                );
              })
            }
          </Select>
        </div>

        <div>
          <Select size="small" label="" value={year} className="min-w-[80px] border-none">
            {({ getCorrectOptionClasses }) =>
              mappedYears.map(({ label, value }) => {
                const newYear = years.find(({ year: y }) => y === value) ?? years[0];

                return (
                  <Option
                    className={getCorrectOptionClasses(value.toString())}
                    key={value}
                    value={value.toString()}
                    {...yearButton(newYear)}
                  >
                    {label}
                  </Option>
                );
              })
            }
          </Select>
        </div>
      </div>

      <Button
        {...addOffset({ months: 1 })}
        variant="ghost"
        className="p-0 hover:bg-transparent active:bg-transparent"
        isIconButton
        ripple={false}
      >
        <ChevronRightIcon className="h-6 w-6 text-primary-gray-300" strokeWidth={2} />
      </Button>
    </div>
  );

  return (
    <div className={className} data-testid={`${dataTestId}-calendar-${index}`}>
      <div>
        {pickerHeaderActions}

        <div className="grid grid-cols-7 mt-5 uppercase font-medium text-[10px] text-primary-gray-300 [&>*:nth-last-child(-n+2)]:text-notification-error">
          {weekDays.map((day) => (
            <span key={`${month}-${day}`}>{day}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 mt-5">
        {days.map((dpDay) => (
          <span
            className={getDayClassName(
              'w-10 h-10 text-main flex items-center justify-center rounded hover:border hover:border-primary-blue-700',
              dpDay
            )}
            key={dpDay.$date.toDateString()}
            {...dayButton(dpDay)}
          >
            {dpDay.day}
          </span>
        ))}
      </div>
    </div>
  );
}
