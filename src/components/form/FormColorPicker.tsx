import { FormEvent, useEffect, useRef } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { DebouncedFunc } from 'lodash';
import debounce from 'lodash.debounce';

import { InputProps } from 'components/Input/Input';
import { Rules } from 'models/global';

type ControlledInputProps = InputProps & {
  rules?: Rules;
  defaultValue?: string;
};

const DEBOUNCE_TIME = 500;

export default function FormColorPicker(props: ControlledInputProps) {
  const { control } = useFormContext();
  const { name, defaultValue = '' } = props;

  const handleColorChangeDebounce = useRef<DebouncedFunc<(x: unknown) => never>>();

  useEffect(() => {
    const currentDebounce = handleColorChangeDebounce.current;
    return () => currentDebounce?.cancel();
  }, []);

  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      name={name}
      render={({ field }) => {
        const { onChange, value } = field;
        handleColorChangeDebounce.current = debounce(onChange, DEBOUNCE_TIME);

        return (
          <label
            htmlFor={name}
            className="bg-primary-gray-white border border-primary-gray-100 rounded-[4px] px-3 pt-[11px] h-[54px] relative flex w-full min-w-[200px] cursor-pointer"
          >
            <span className="absolute text-[12px] top-0 text-primary-gray-300 font-normal">
              {props.label}
            </span>
            <div className="text-primary-gray-900 text-main font-normal flex items-center">
              <div
                className="w-[15px] h-[15px] mr-[5px] border border-primary-gray-100"
                style={{ backgroundColor: value }}
              />
              {value}
            </div>
            <input
              className="invisible w-0 h-0"
              type="color"
              name={name}
              id={name}
              value={value}
              onChange={(event: FormEvent<HTMLInputElement>) =>
                handleColorChangeDebounce.current?.(event.currentTarget.value)
              }
            />
          </label>
        );
      }}
    />
  );
}
