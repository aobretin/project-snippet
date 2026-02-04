import { DPDay } from '@rehookify/datepicker';
import clsx from 'clsx';

export const getDayClassName = (
  className: string,
  { selected, disabled, inCurrentMonth, now, range }: DPDay
) =>
  clsx(className, range, {
    'bg-primary-blue-50': ['will-be-in-range', 'in-range'].includes(range),
    'bg-primary-blue-700 text-primary-gray-white': selected,
    'text-primary-gray-100 cursor-not-allowed': disabled,
    'text-primary-gray-300': !inCurrentMonth,
    'border border-primary-blue-700': now,
  });

export const formatDate = (date: Date | string, unifier = '.') => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();

  let month = (newDate.getMonth() + 1).toString();
  let day = newDate.getDate().toString();

  if (month.length < 2) month = `0${month}`;
  if (day.length < 2) day = `0${day}`;

  return [day, month, year].join(unifier);
};

export const formatDateTime = (date: Date | string, unifier = '.') => {
  const formattedDate = formatDate(date, unifier);

  const dateObj = new Date(date);
  const hours = dateObj.getHours();
  const minutes = `0${dateObj.getMinutes()}`.slice(-2);
  const seconds = `0${dateObj.getSeconds()}`.slice(-2);
  return `${formattedDate} ${hours}:${minutes}:${seconds}`;
};

export const getFormattedInputDate = (
  date: Date[],
  mode: 'single' | 'range',
  format = 'dd.mm.yyyy'
): string => {
  if (mode === 'single') {
    return formatDate(date[0]);
  }

  return `${formatDate(date[0])} - ${date[1] ? formatDate(date[1]) : format}`;
};
