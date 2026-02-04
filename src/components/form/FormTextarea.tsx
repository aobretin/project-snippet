import { useFormContext, Controller } from 'react-hook-form';
import Textarea, { TextareaProps } from 'components/Textarea/Textarea';

export type ControlledTextareaProps = TextareaProps & {
  rules?: Record<string, unknown>;
  defaultValue?: string;
};

export default function FormTextarea(props: ControlledTextareaProps) {
  const { control } = useFormContext();
  const { name, rules, defaultValue = '', maxLength, ...rest } = props;

  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      name={name}
      rules={rules}
      render={({ field: { ref: _ref, ...restOfField }, fieldState: { error, invalid } }) => (
        <Textarea
          maxLength={maxLength}
          error={invalid}
          hint={error?.message}
          {...restOfField}
          {...rest}
        />
      )}
    />
  );
}
