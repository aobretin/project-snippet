import { Button as MTWButton } from '@material-tailwind/react';
import type { ButtonProps as MTWButtonProps } from '@material-tailwind/react';
import clsx from 'clsx';
import { CogIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { Ref, forwardRef, useState } from 'react';

export interface ButtonProps extends Omit<MTWButtonProps, 'variant' | 'size'> {
  variant?: 'primary' | 'secondary' | 'outlined' | 'ghost';
  size?: 'L' | 'M' | 'S';
  isIconButton?: boolean;
  isLoading?: boolean;
  hasMultiActions?: boolean;
}

export default forwardRef(function Button(
  {
    variant = 'primary',
    size = 'L',
    children,
    ref: _ref,
    onClick,
    disabled,
    className,
    isIconButton,
    isLoading,
    hasMultiActions,
    // when we have more info, this will require a "multiActions" prop with the actual items setup
    ...rest
  }: ButtonProps,
  ref
) {
  const [isMultiActionExpanded, setIsMultiActionExpanded] = useState<boolean>(false);
  const btnAction = hasMultiActions
    ? () => setIsMultiActionExpanded(!isMultiActionExpanded)
    : onClick;

  return (
    <MTWButton
      ref={ref as Ref<HTMLButtonElement>}
      onClick={btnAction}
      className={clsx(
        'rounded-[4px] font-normal capitalize text-fontSize-main shadow-none focus:outline-0 hover:border-transparent hover:shadow-none flex items-center justify-center gap-1.5',
        { [isIconButton ? 'p-3' : 'py-3 px-5 h-12']: size === 'L' },
        { [isIconButton ? 'p-2' : 'py-2 px-4']: size === 'M' },
        { [isIconButton ? 'p-1' : 'py-1 px-3']: size === 'S' },
        {
          ['text-primary-gray-white bg-primary-blue-700 hover:bg-primary-blue-600 active:bg-primary-blue-800']:
            variant === 'primary',
        },
        {
          ['text-primary-gray-800 bg-primary-gray-50 hover:bg-primary-gray-30 active:bg-primary-gray-100']:
            variant === 'secondary',
        },
        {
          ['text-primary-gray-800 border border-primary-gray-50 bg-transparent hover:bg-primary-blue-30 active:bg-primary-blue-100']:
            variant === 'outlined',
        },
        {
          ['text-primary-blue-700 border-transparent bg-transparent hover:brightness-150 active:bg-primary-blue-100']:
            variant === 'ghost',
        },
        {
          ['text-primary-gray-100 bg-primary-gray-30']:
            disabled && ['primary', 'secondary'].includes(variant),
        },
        className
      )}
      disabled={disabled || isLoading}
      {...rest}
    >
      <>
        {isLoading && (
          <CogIcon
            data-testid="button-loading-icon"
            strokeWidth={2}
            className="animate-spin h-5 w-5"
          />
        )}
        {children}
        {hasMultiActions && (
          <ChevronDownIcon
            data-testid="button-multi-action-icon"
            strokeWidth={2}
            className={clsx(
              'h-4 w-4 transition-transform',
              isMultiActionExpanded ? 'rotate-180' : 'rotate-0'
            )}
          />
        )}
      </>
    </MTWButton>
  );
});
