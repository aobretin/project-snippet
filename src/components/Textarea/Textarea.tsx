import { Textarea as MTWTextarea, Typography } from '@material-tailwind/react';
import type { TextareaProps as MTWTextareaProps } from '@material-tailwind/react';
import clsx from 'clsx';
import { useState } from 'react';

export interface TextareaProps
  extends Omit<
    MTWTextareaProps,
    'size' | 'label' | 'variant' | 'color' | 'success' | 'icon' | 'shrink' | 'name'
  > {
  name: string;
  label?: string;
  error?: boolean;
  size?: 'large' | 'medium' | 'small';
  hint?: string;
  maxLength?: number;
}

export default function Textarea({
  error,
  size = 'large',
  label,
  hint,
  onChange,
  disabled,
  required,
  ref: _ref,
  className,
  maxLength,
  ...rest
}: TextareaProps) {
  const isLarge = size === 'large';
  const [text, setText] = useState('');

  const handleChange = (event) => {
    const inputValue = event.target.value;
    setText(inputValue);
    if (onChange) {
      onChange(event);
    }
  };

  const characterCount = text.length;

  return (
    <div className="relative w-full">
      <MTWTextarea
        maxLength={maxLength}
        error={error}
        onChange={handleChange}
        label={`${label}${required ? '*' : ''}`}
        disabled={disabled}
        placeholder={!label || !isLarge ? label : undefined}
        className={clsx(
          `bg-primary-gray-white
          !rounded-[4px]
          px-3,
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
          { ['px-3 py-3 pt-5 focus:!pt-5 placeholder-shown:!pt-3']: label && isLarge },
          { ['!py-2']: size === 'medium' },
          { ['!py-1']: size === 'small' },
          { ['!border-notification-error']: error },
          { ['!border-primary-gray-100']: !error },
          className
        )}
        labelProps={{
          className: clsx(
            `!text-[12px]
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
            { ['hidden']: !label || !isLarge }
          ),
        }}
        {...rest}
      />
      {maxLength && (
        <div className="flex self-end justify-end text-xs text-minor text-gray-500">
          <span>{characterCount}</span>/{maxLength}
        </div>
      )}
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
