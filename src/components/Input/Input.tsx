import { useState, useEffect } from 'react';
import { Input as MTWInput, Typography } from '@material-tailwind/react';
import type { InputProps as MTWInputProps } from '@material-tailwind/react';
import clsx from 'clsx';

export interface InputProps
  extends Omit<
    MTWInputProps,
    'size' | 'label' | 'variant' | 'color' | 'success' | 'icon' | 'shrink' | 'name'
  > {
  label: string;
  name: string;
  error?: boolean;
  size?: 'large' | 'medium' | 'small';
  hint?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  maxLength?: number;
}

export default function Input({
  error,
  size = 'large',
  label,
  hint,
  onChange,
  iconLeft,
  iconRight,
  disabled,
  required,
  ref: _ref,
  className,
  maxLength,
  labelProps,
  value,
  defaultValue,
  ...rest
}: InputProps) {
  const [hasValue, setHasValue] = useState(false);

  useEffect(() => {
    setHasValue(!!(value || defaultValue || value === 0));
  }, [value, defaultValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(!!e.target.value);
    if (onChange) {
      onChange(e);
    }
  };

  const isLarge = size === 'large';

  return (
    <div className="relative w-full">
      {iconLeft && (
        <div
          data-testid="input-icon-left"
          className={clsx('absolute z-10 left-[6px] top-[14px] text-primary-gray-900 w-5', {
            ['!text-primary-gray-40']: disabled,
          })}
        >
          {iconLeft}
        </div>
      )}
      <MTWInput
        maxLength={maxLength}
        crossOrigin={null}
        error={error}
        onChange={handleInputChange}
        label={`${label}${required ? '*' : ''}`}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        placeholder={!isLarge ? label : undefined}
        containerProps={{
          className: `min-w-0 ${!isLarge ? 'h-fit' : 'h-12'}`,
        }}
        className={clsx(
          `bg-primary-gray-white
          !rounded-[4px]
          px-3
          leading-6
          !text-primary-gray-900
          disabled:bg-primary-gray-white
          disabled:!border-primary-gray-40
          disabled:hover:!border-primary-gray-40
          disabled:!text-primary-gray-40
          disabled:placeholder:!text-primary-gray-40
          disabled:!border
          focus:!border
          focus:!border-primary-blue-700
          hover:!border-primary-gray-300
          placeholder:text-primary-gray-300`,
          { ['px-3 py-3 pt-5 focus:!pt-5 placeholder-shown:!pt-3']: isLarge },
          { ['!py-2']: size === 'medium' },
          { ['!py-1']: size === 'small' },
          { ['!border-notification-error']: error },
          { ['!border-primary-gray-100']: !error },
          { ['!pl-[30px]']: iconLeft },
          { ['!pr-[30px]']: iconRight },
          className
        )}
        labelProps={{
          className: clsx(
            labelProps?.className,
            `!text-[12px]
            flex
            items-center
            top-0
            !leading-[32px]
            !text-primary-gray-300
            peer-disabled:!text-primary-gray-40
            peer-placeholder-shown:!leading-[50px]
            peer-placeholder-shown:!text-main
            peer-focus:text-primary-gray-300
            peer-focus:!leading-[32px]
            peer-focus:!text-[12px]
            peer-focus:!before:border-t-0
            before:!border-t-0
            peer-focus:!before:border-l-0
            before:!border-l-0
            peer-focus:after:!border-t-0
            after:!border-t-0
            peer-focus:after:!border-r-0
            after:!border-r-0`,
            { ['!pb-6']: hasValue },
            { ['!pl-4']: iconLeft },
            { ['hidden']: !isLarge }
          ),
        }}
        {...rest}
      />
      {iconRight && (
        <div
          data-testid="input-icon-right"
          className={clsx('absolute z-10 right-[8px] top-[14px] text-primary-gray-900 h-5 w-5', {
            ['!text-primary-gray-40']: disabled,
          })}
        >
          {iconRight}
        </div>
      )}
      {hint && (
        <Typography
          className={clsx('!text-primary-gray-300 text-minor text-left', {
            ['!text-notification-error pt-2']: error,
          })}
        >
          {hint}
        </Typography>
      )}
    </div>
  );
}
