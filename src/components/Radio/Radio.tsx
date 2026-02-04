import { Radio as MTWRadio } from '@material-tailwind/react';
import type { RadioProps as MTWRadioProps } from '@material-tailwind/react';
import { StopCircleIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';
import { ReactNode } from 'react';

const capitalizeFirstLetter = (label: ReactNode) => {
  if (typeof label !== 'string') return label;

  return label && label.charAt(0).toUpperCase() + label.slice(1);
};

export interface RadioProps extends MTWRadioProps {
  id: string;
  name: string;
  label: ReactNode;
  defaultChecked?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  containerClassName?: string;
}

export default function Radio({
  id,
  name,
  label,
  disabled = false,
  hasError = false,
  ref: _ref,
  className,
  containerClassName,
  ...rest
}: RadioProps) {
  return (
    <div className="flex flex-col">
      <MTWRadio
        crossOrigin={null}
        id={id}
        name={name}
        containerProps={{ className: containerClassName }}
        className={clsx(
          'border-gray-500 hover:before:opacity-0  hover:border-gray-600 disabled:border-gray-400 hover:bg-transparent checked:border-4 checked:border-primary-blue-700 checked:hover:border-primary-blue-500 checked:disabled:border-blue-100',
          {
            ['border border-notification-error hover:border checked:border checked:hover:border hover:border-notification-error checked:border-notification-error checked:hover:border-notification-error']:
              hasError,
          },
          className
        )}
        icon={<StopCircleIcon />}
        disabled={disabled}
        ripple={false}
        label={capitalizeFirstLetter(label)}
        {...rest}
      />
    </div>
  );
}
