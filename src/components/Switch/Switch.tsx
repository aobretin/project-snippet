import { Switch as MTWSwitch, Typography } from '@material-tailwind/react';
import type { SwitchProps as MTWSwitchProps } from '@material-tailwind/react';
import clsx from 'clsx';
import React from 'react';

export interface SwitchProps extends Omit<MTWSwitchProps, 'ref'> {
  label?: string;
  hint?: string;
}

export default function Switch({
  id,
  className,
  containerProps,
  circleProps,
  labelProps,
  hint,
  ...rest
}: SwitchProps) {
  const switchId = React.useId(); // fixes an unexpected behavior where Switches without ID are assigned 'switch' as the ID
  return (
    <div className="flex flex-col">
      <MTWSwitch
        crossOrigin={null}
        id={id || switchId}
        className={clsx(
          'h-full w-full bg-primary-gray-100 hover:bg-primary-gray-200 checked:bg-primary-blue-700 hover:checked:bg-primary-blue-500 disabled:bg-primary-gray-50 disabled:checked:bg-primary-blue-100',
          className
        )}
        containerProps={{
          ...containerProps,
          className: clsx('h-5 w-8 select-none', containerProps?.className || ''),
        }}
        circleProps={{
          ...circleProps,
          className: clsx(
            'peer-checked:-left-0.5 border-transparent peer-checked:border-transparent shadow-none left-0.5 before:hidden h-4 w-4',
            circleProps?.className
          ),
        }}
        labelProps={{
          ...labelProps,
          className: clsx(
            'font-normal leading-5 whitespace-pre ml-2 mt-0 lowercase first-letter:uppercase',
            labelProps?.className
          ),
        }}
        {...rest}
        ripple={false}
      />
      {hint && (
        <Typography className="!text-primary-gray-300 text-minor text-left">{hint}</Typography>
      )}
    </div>
  );
}
