import Switch, { SwitchProps } from 'components/Switch/Switch';
import { Controller } from 'react-hook-form';

type FormSwitchProps = SwitchProps & {
  name: string;
  disableDefaultOnChange?: boolean;
};

export default function FormSwitch({
  name,
  onChange: customOnChange,
  disableDefaultOnChange,
  ...rest
}: FormSwitchProps) {
  return (
    <Controller
      name={name}
      render={({ field: { ref, value, onChange, ...others } }) => (
        <Switch
          inputRef={ref}
          value={value}
          {...others}
          {...rest}
          checked={value === true}
          onChange={(e) => {
            if (disableDefaultOnChange) {
              customOnChange?.(e);
            } else {
              customOnChange?.(e);
              onChange(e);
            }
          }}
        />
      )}
    />
  );
}
