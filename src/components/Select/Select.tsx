import { useState, useCallback } from 'react';

import { Select as MTWSelect, Option, Typography } from '@material-tailwind/react';
import type { SelectProps as MTWSelectProps, SelectOptionProps } from '@material-tailwind/react';
import clsx from 'clsx';
import { boxShadowClass } from 'styles/reusable';

export type SelectOption = Omit<SelectOptionProps, 'children'> & {
  label: string;
  value: string;
};

export interface SelectProps
  extends Omit<
    MTWSelectProps,
    'size' | 'label' | 'variant' | 'color' | 'success' | 'icon' | 'shrink' | 'children'
  > {
  label?: string;
  options?: SelectOption[];
  error?: boolean;
  size?: 'large' | 'medium' | 'small';
  hint?: string;
  required?: boolean;
  children?: ({
    getCorrectOptionClasses,
  }: {
    getCorrectOptionClasses: (value: string) => string;
  }) => React.ReactNode;
}

export default function Select({
  error,
  size = 'large',
  label,
  hint,
  onChange,
  required,
  disabled,
  value,
  options,
  children,
  ref: _ref,
  className,
  ...rest
}: SelectProps) {
  const [selected, setSelected] = useState<string | undefined>(value);
  const isLarge = size === 'large';

  const getCorrectOptionClasses = useCallback(
    (selectValue: string) => {
      return clsx('text-primary-gray-900 rounded-none hover:bg-primary-gray-20', {
        ['bg-primary-blue-700 text-primary-gray-white hover:!bg-primary-blue-700 hover:!text-primary-gray-white']:
          selected === selectValue,
      });
    },
    [selected]
  );

  return (
    <div className="relative w-full">
      <MTWSelect
        error={error}
        onChange={(option) => {
          onChange?.(option);
          setSelected(option);
        }}
        value={value}
        label={label ? `${label}${required ? '*' : ''}` : ''}
        disabled={disabled}
        placeholder={!isLarge ? label : undefined}
        containerProps={{
          className: clsx(
            '!min-w-0',
            { ['[&>button>span]:!py-0']: !label?.length },
            { ['h-12']: isLarge },
            { ['h-[36px]']: size === 'medium' },
            { ['h-[31.5px]']: size === 'small' }
          ),
        }}
        menuProps={{
          className: `py-2 px-0 rounded-[4px] border-0 ${boxShadowClass}`,
        }}
        className={clsx(
          `bg-primary-gray-white
          !rounded-[4px]
          px-3,
          !border
          !text-primary-gray-900
          disabled:bg-primary-gray-white
          disabled:!border-primary-gray-40
          disabled:hover:!border-primary-gray-40
          disabled:!text-primary-gray-40
          disabled:placeholder:!text-primary-gray-40
          disabled:!border
          focus:!border
          focus:!border-primary-blue-700
          active:!border-primary-blue-700
          hover:!border-primary-gray-300
          placeholder:text-primary-gray-300`,
          { ['!py-3']: isLarge },
          { ['!py-2']: size === 'medium' },
          {
            ['!py-1 [&>div]:top-[18px] [&>span]:top-[16px]']: size === 'small',
          },
          { ['!border-notification-error']: error },
          { ['!border-primary-gray-100']: !error },
          { '[&>:first-child]:pt-2': selected },
          className
        )}
        labelProps={{
          className: clsx(
            `!text-main
            !leading-[50px]
            !text-primary-gray-300
            -left-[2px]
            peer-disabled:!text-primary-gray-40
            before:!border-t-0
            peer-focus:!before:border-l-0
            before:!border-l-0
            peer-focus:after:!border-t-0
            after:!border-t-0
            peer-focus:after:!border-r-0
            after:!border-r-0`,
            { ['hidden']: !isLarge && selected },
            {
              ['peer-aria-[expanded=true]:!text-[12px] peer-aria-[expanded=true]:!leading-[32px]']:
                isLarge,
            },
            {
              ['!leading-[45px] peer-aria-[expanded=true]:!text-main']: [
                'small',
                'medium',
              ].includes(size),
            },
            { ['!text-[12px] !leading-[32px]']: selected },
            { ['pt-1']: !selected }
          ),
        }}
        {...rest}
      >
        {options
          ? options.map(({ value: optionValue, label: optionLabel, disabled: optionDisabled }) => (
              <Option
                className={getCorrectOptionClasses(optionValue)}
                key={optionValue}
                value={optionValue}
                disabled={optionDisabled}
              >
                {optionLabel}
              </Option>
            ))
          : children?.({ getCorrectOptionClasses })}
      </MTWSelect>
      {hint && (
        <Typography
          className={clsx('!text-primary-gray-300 text-minor text-left', {
            ['!text-notification-error']: error,
          })}
        >
          {hint}
        </Typography>
      )}
    </div>
  );
}
