import Select, { SelectProps } from 'components/Select/Select';
import { useEffect, useState } from 'react';
import { useFormContext, Controller } from 'react-hook-form';

export type ControlledSelectProps = SelectProps & {
  name: string;
  rules?: Record<string, unknown>;
  defaultValue?: string;
};

export default function FormSelect(props: ControlledSelectProps) {
  const { control } = useFormContext();

  // Force rerendering when props change. Workaround for https://github.com/creativetimofficial/material-tailwind/issues/419
  const [key, setKey] = useState('');
  useEffect(() => setKey(crypto.randomUUID()), [props]);

  const { name, rules, defaultValue = '', ...rest } = props;

  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      rules={rules}
      name={name}
      render={({ field: { ref: _ref, ...restOfField }, fieldState: { invalid } }) => (
        <Select error={invalid} key={key} {...restOfField} {...rest} />
      )}
    />
  );
}
