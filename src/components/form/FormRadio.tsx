import Radio, { RadioProps } from 'components/Radio/Radio';
import { Controller } from 'react-hook-form';

export default function FormRadio({
  id,
  label,
  name,
  onChange: theirOnChange,
  ...props
}: RadioProps) {
  const isControlled = typeof props.value !== 'undefined';
  return (
    <Controller
      name={name}
      render={({ field: { ref, onChange, ...field } }) => {
        const checkedProp = isControlled
          ? { checked: props.value === field.value }
          : { defaultChecked: props.value === field.value };
        return (
          <Radio
            {...field}
            inputRef={ref}
            id={id}
            label={label}
            {...props}
            {...checkedProp}
            onChange={(e) => {
              e.persist();
              onChange(e);
              theirOnChange?.(e);
            }}
          />
        );
      }}
    />
  );
}
