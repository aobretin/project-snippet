import PickerDropdown, { PickerDropdownProps } from 'components/PickerDropdown/PickerDropdown';
import { Rules } from 'models/global';
import { useFormContext, Controller } from 'react-hook-form';

type FormPickerDropdownProps<T> = PickerDropdownProps<T> & {
  rules?: Rules;
};

export type MultiSelectOption = {
  value: string;
  label: string;
  key: string;
};

export default function FormPickerDropdown<T>(props: FormPickerDropdownProps<T>) {
  const { control } = useFormContext();
  const { name, rules, defaultValue = null, ...rest } = props;

  return (
    <Controller
      control={control}
      rules={rules}
      defaultValue={defaultValue}
      name={name}
      render={({ field: { ref: _ref, ...restOfField }, fieldState: { invalid, error } }) => {
        return (
          <PickerDropdown hasError={invalid} hint={error?.message} {...restOfField} {...rest} />
        );
      }}
    />
  );
}
