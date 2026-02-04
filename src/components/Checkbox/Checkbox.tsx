import { ReactNode } from 'react';
import { Checkbox as MTWCheckbox } from '@material-tailwind/react';
import type { CheckboxProps as MTWCheckboxProps } from '@material-tailwind/react';
import { ChevronDownIcon, ChevronRightIcon, MinusSmallIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';

export interface CheckboxProps extends MTWCheckboxProps {
  disabled?: boolean;
  indeterminate?: boolean;
  label?: string | ReactNode;
  error?: boolean;
  expanded?: boolean;
  labelClassName?: string;
  containerClassName?: string;
  onExpand?: () => void;
  onCollapse?: () => void;
  children?: ReactNode;
}

export default function Checkbox({
  indeterminate,
  error,
  expanded,
  disabled,
  onExpand,
  onCollapse,
  ref: _ref, // Fix some typing issues if we need to pass the ref
  children,
  className,
  labelClassName,
  containerClassName,
  ...rest
}: CheckboxProps) {
  return (
    <div className="flex flex-col">
      <div className="inline-flex items-center">
        <ExpansionIcon {...{ disabled, expanded, onExpand, onCollapse }} />
        <MTWCheckbox
          onPointerEnterCapture={undefined}
          onPointerLeaveCapture={undefined}
          ripple={false}
          crossOrigin={null}
          disabled={disabled}
          containerProps={{ className: containerClassName }}
          className={clsx(
            'transition-none',
            'w-4 h-4 rounded-sm',
            {
              'border border-notification-error checked:border-notification-error checked:bg-notification-error hover:checked:bg-notification-error':
                error,
              'border-primary-gray-100 checked:border-0 hover:border-primary-gray-200 disabled:border-primary-gray-50 checked:bg-primary-blue-700 checked:hover:bg-primary-blue-500':
                !error,
            },
            className
          )}
          labelProps={{
            className: clsx(
              labelClassName,
              'capitalize text-primary-gray-900 font-normal leading-5 disabled:text-primary-gray-100 flex flex-col items-start'
            ),
          }}
          icon={
            indeterminate ? (
              <MinusSmallIcon className="w-6" data-testid="indeterminate-icon" />
            ) : undefined
          }
          {...rest}
        />
      </div>
      {expanded && children}
    </div>
  );
}

type ExpansionIconProps = {
  disabled?: boolean;
  expanded?: boolean;
  onExpand?: () => void;
  onCollapse?: () => void;
};
function ExpansionIcon({ disabled, expanded, onExpand, onCollapse }: ExpansionIconProps) {
  if (expanded === undefined) {
    return null;
  }
  const classes = clsx(
    'mr-[-3px] w-4 h-5 hover:cursor-pointer',
    disabled ? 'text-primary-gray-100' : 'text-primary-gray-300'
  );
  if (expanded) {
    return <ChevronDownIcon data-testid="chevron-down" className={classes} onClick={onCollapse} />;
  }
  return <ChevronRightIcon data-testid="chevron-up" className={classes} onClick={onExpand} />;
}
