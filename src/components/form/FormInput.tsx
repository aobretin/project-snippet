import Input, { InputProps } from 'components/Input/Input';
import { Rules } from 'models/global';
import { FormEvent } from 'react';
import { useFormContext, Controller } from 'react-hook-form';

type ControlledInputProps = InputProps & {
  rules?: Rules;
  defaultValue?: string;
  triggerValidationFor?: string[];
};

export default function FormInput(props: ControlledInputProps) {
  const { control, trigger } = useFormContext();
  const { name, rules, hint, defaultValue = '', maxLength, triggerValidationFor, ...rest } = props;

  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      name={name}
      rules={rules}
      render={({
        field: { ref: _ref, onChange, ...restOfField },
        fieldState: { error, invalid },
      }) => (
        <Input
          error={invalid}
          hint={error?.message ?? hint}
          maxLength={maxLength}
          onChange={(event: FormEvent<HTMLInputElement>) => {
            onChange(event.currentTarget.value);
            if (triggerValidationFor) trigger(triggerValidationFor);
          }}
          {...restOfField}
          {...rest}
        />
      )}
    />
  );
}
