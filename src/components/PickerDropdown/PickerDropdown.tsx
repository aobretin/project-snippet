import React, { useState } from 'react';
import {
  SingleValue,
  MultiValue,
  ActionMeta,
  MultiValueRemoveProps,
  InputActionMeta,
} from 'react-select';
import makeAnimated from 'react-select/animated';
import CreatableSelect from 'react-select/creatable';
import clsx from 'clsx';
import { boxShadowClass } from 'styles/reusable';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { Typography } from '@material-tailwind/react';
import Down16 from '../../assets/icons/Down16.svg';

export interface PickerDropdownProps<T> {
  options: T[];
  name: string;
  isMulti?: boolean;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onChange?: (newValue: SingleValue<T> | MultiValue<T>, actionMeta: ActionMeta<T>) => void;
  onCreateOption?: (newValue: string) => void;
  isValidNewOption?: (inputValue: string, selectValue: SingleValue<T> | MultiValue<T>) => boolean;
  value?: SingleValue<T> | MultiValue<T>;
  defaultValue?: SingleValue<T> | MultiValue<T>;
  disabled?: boolean;
  placeholder?: string;
  required?: boolean;
  isSearchable?: boolean;
  isClearable?: boolean;
  isLoading?: boolean;
  hasError?: boolean;
  hint?: string;
  'data-testid'?: string;
  disableCreate?: boolean;
  maxInputLength?: number;
}

const animatedComponents = makeAnimated();

export default function PickerDropdown<T>({
  isSearchable = true,
  isClearable = false,
  isLoading,
  options,
  isMulti,
  defaultValue,
  onChange,
  onBlur,
  onCreateOption,
  isValidNewOption,
  value,
  disabled,
  placeholder,
  hasError,
  hint,
  required,
  'data-testid': dataTestId,
  disableCreate = false,
  maxInputLength,
}: PickerDropdownProps<T>) {
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (newValue: string, actionMeta: InputActionMeta) => {
    // restrict max length of input value
    if (
      !maxInputLength ||
      newValue.length <= maxInputLength ||
      actionMeta.action === 'input-blur'
    ) {
      setInputValue(newValue);
    }
  };

  const isValidNewOptionHandler = (inputToValidate: string) => {
    if (disableCreate) return false;
    if (maxInputLength)
      return inputToValidate.trim().length > 0 && inputToValidate.length <= maxInputLength;
    return inputToValidate.trim().length > 0;
  };

  return (
    <div className="relative w-full" data-testid={dataTestId}>
      <CreatableSelect
        classNames={{
          indicatorsContainer({ selectProps }) {
            return clsx('transition-transform', { ['rotate-180']: selectProps.menuIsOpen });
          },
          valueContainer({ selectProps, hasValue }) {
            return clsx('gap-y-1 min-h-8 top-0.5', { 'pt-2': selectProps.isMulti && hasValue });
          },
          multiValue() {
            return clsx(
              'rounded-[4px] inline-block text-[14px] font-normal capitalize text-primary-gray-900 bg-primary-gray-30 px-2 mr-1',
              { ['opacity-50']: disabled }
            );
          },
          singleValue() {
            return clsx('h-5');
          },
          multiValueRemove() {
            return '[&>svg]w-[16px] [&>svg]h-[16px] [&>svg]text-main text-primary-gray-300 !min-h-10 max-h-full';
          },
          placeholder({ isDisabled }) {
            return clsx('text-primary-gray-300 capitalize text-[12px]', {
              ['!text-primary-gray-40']: isDisabled,
            });
          },
          input() {
            return 'cursor-pointer';
          },
          container({ hasValue, isFocused }) {
            return clsx('peer w-full', { ['hasValue']: hasValue || isFocused });
          },
          control({ isFocused, isDisabled }) {
            return clsx(
              'h-auto bg-primary-gray-white px-3 py-[6px] rounded-[4px] text-primary-gray-900 border border-primary-gray-100  border-primary-gray-100 hover:border-primary-gray-300',
              { ['!border-primary-blue-700 ']: isFocused },
              { ['!border-notification-error']: hasError },
              {
                ['!bg-primary-gray-white !border-primary-gray-40 hover:!border-primary-gray-40 !text-primary-gray-40']:
                  isDisabled,
              }
            );
          },
          menu() {
            return `!z-20 py-2 text-primary-gray-900 bg-primary-gray-white rounded-[4px] w-full mt-1 z-20 ${boxShadowClass}`;
          },
          option({ isSelected }) {
            return clsx('px-3 py-2 !cursor-pointer hover:bg-primary-gray-20 whitespace-pre-line', {
              ['bg-primary-blue-700 text-primary-gray-white hover:!bg-primary-blue-700 hover:!text-primary-gray-white']:
                isSelected,
            });
          },
        }}
        components={{
          ...animatedComponents,
          DropdownIndicator: () => <img src={Down16} alt={'dropdown-arrow'} />,
          MultiValueRemove: ({ innerProps }: MultiValueRemoveProps<T>) => (
            <div
              {...innerProps}
              className="w-[20px] h-[20px] text-main text-primary-gray-300 cursor-pointer"
            >
              <XMarkIcon className="w-[20px] h-[20px]" data-testid="chip-close" />
            </div>
          ),
        }}
        placeholder={null}
        options={options}
        isMulti={isMulti}
        onChange={onChange}
        onBlur={onBlur}
        onCreateOption={onCreateOption}
        inputValue={inputValue}
        onInputChange={handleInputChange}
        isValidNewOption={isValidNewOption || isValidNewOptionHandler}
        value={value}
        defaultValue={defaultValue}
        isDisabled={disabled}
        isSearchable={isSearchable}
        isClearable={isClearable}
        isLoading={isLoading}
        createOptionPosition="first"
        unstyled
      />
      <label className="absolute transition-[top] text-primary-gray-300 text-main top-[10px] left-[12px] peer-[.hasValue]:-top-[1px] peer-[.hasValue]:text-[12px]">
        {`${placeholder}${required ? '*' : ''}`}
      </label>
      {hint && (
        <Typography
          className={clsx('!text-primary-gray-300 text-minor text-left', {
            ['!text-notification-error pt-2']: hasError,
          })}
        >
          {hint}
        </Typography>
      )}
    </div>
  );
}
