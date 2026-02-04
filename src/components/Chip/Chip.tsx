import { Chip as MTWChip } from '@material-tailwind/react';
import type { ChipProps as MTWChipProps } from '@material-tailwind/react';
import clsx from 'clsx';
import { XMarkIcon } from '@heroicons/react/20/solid';
import TruncatedText from 'components/TruncatedText/TruncatedText';

export interface ChipProps extends Omit<MTWChipProps, 'variant' | 'size'> {
  variant?: 'filled' | 'outlined';
  size?: 'L' | 'S';
  normalCase?: boolean;
  flow?: boolean;
}

export default function Chip({
  variant = 'filled',
  size = 'S',
  onClose,
  open,
  value,
  className,
  icon,
  normalCase,
  flow,
  ...rest
}: ChipProps) {
  return (
    <MTWChip
      icon={icon}
      open={open}
      size="sm"
      action={
        onClose && (
          <button onClick={onClose}>
            <XMarkIcon
              data-testid="chip-close"
              className={clsx('h-4 w-4 absolute right-2 top-[5px] cursor-pointer', {
                ['top-[11px]']: size === 'L',
              })}
            />
          </button>
        )
      }
      onClose={onClose}
      className={clsx(
        'rounded-[4px] inline-block text-[14px] font-normal text-primary-gray-900 text-ellipsis overflow-hidden',
        { ['tooltip max-w-[150px]']: !flow },
        { ['bg-primary-gray-30']: variant === 'filled' },
        { ['bg-transparent border border-primary-gray-100']: variant === 'outlined' },
        { ['px-2 py-0.5']: size === 'S' },
        { ['px-3 py-2']: size === 'L' },
        { ['capitalize']: !normalCase },
        { ['normal-case']: normalCase },
        className
      )}
      value={<TruncatedText text={value} />}
      {...rest}
    />
  );
}
