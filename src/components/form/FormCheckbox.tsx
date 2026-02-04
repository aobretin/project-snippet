import Checkbox, { CheckboxProps } from 'components/Checkbox/Checkbox';
import { useFormContext, Controller } from 'react-hook-form';

type ControlledCheckboxProps = Omit<CheckboxProps, 'defaultValue'> & {
  rules?: Record<string, unknown>;
  defaultValue?: boolean | string;
  name: string;
};

export default function FormCheckbox(props: ControlledCheckboxProps) {
  const { control } = useFormContext();
  const { name, rules, defaultValue = true, ...rest } = props;

  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      rules={rules}
      name={name}
      render={({ field: { ref: _ref, ...restOfField }, fieldState: { invalid } }) => (
        <Checkbox error={invalid} {...restOfField} {...rest} />
      )}
    />
  );
}
