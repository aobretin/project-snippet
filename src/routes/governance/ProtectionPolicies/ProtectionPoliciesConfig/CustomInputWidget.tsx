import { WidgetProps } from '@rjsf/utils';
import Input from 'components/Input/Input';

export const CustomInputWidget = ({
  id,
  label,
  required,
  value,
  onChange,
  disabled,
  placeholder,
  onBlur,
  autofocus,
  readonly,
}: WidgetProps) => {
  return (
    <Input
      id={id}
      name={id}
      label={label ?? ''}
      value={value ?? ''}
      required={required}
      disabled={disabled ?? readonly}
      onChange={(e) => onChange(e.target.value)}
      onBlur={(e) => onBlur?.(id, e.target.value)}
      autoFocus={autofocus}
      placeholder={placeholder}
    />
  );
};
