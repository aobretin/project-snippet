import clsx from 'clsx';
import H3 from 'components/Text/H3';
import { FormattedMessage } from 'react-intl';
import { messages } from './messages';
import BasicRadio from 'components/basic/BasicRadio';
import { DetailedHTMLProps, InputHTMLAttributes } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { VariantTwinApproach } from 'api-gen/api';

export enum GuideApproach {
  Guide = 'guide',
}

export type Approaches = VariantTwinApproach | GuideApproach;
export const approaches = { ...GuideApproach, ...VariantTwinApproach };

type ApproachProps = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> & {
  approach: Approaches;
};

export function Approach({ approach, ...props }: ApproachProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name="approach"
      defaultValue={approach}
      control={control}
      render={({ field }) => {
        const isSelected = field.value === approach;
        return (
          <div
            className={clsx(
              'relative flex flex-1 flex-grow items-start gap-3 py-2 pl-3 pr-5 rounded border bg-primary-gray-white',
              {
                'border-primary-blue-700 shadow-sm': isSelected,
                'border-primary-gray-40': !isSelected,
                'opacity-50': props.disabled,
              }
            )}
          >
            <label
              className={clsx('absolute top-0 left-0 w-full h-full cursor-pointer', {
                '!cursor-not-allowed': props.disabled,
              })}
              htmlFor={approach}
            />
            <BasicRadio id={approach} {...props} {...field} value={approach} checked={isSelected} />
            <div>
              <H3>
                <span className={clsx({ 'text-primary-blue-700': isSelected })}>
                  <FormattedMessage {...messages[approach]} />
                </span>
              </H3>
              <span>
                <FormattedMessage {...messages[`${approach}Description`]} />
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
