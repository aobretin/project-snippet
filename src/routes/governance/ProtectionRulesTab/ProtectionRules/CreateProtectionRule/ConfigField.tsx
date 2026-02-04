import { Controller } from 'react-hook-form';
import { isRequired } from './utils';
import Input from 'components/Input/Input';
import { ConfigurationProperty } from 'api-gen/api';

export type ConfigFieldProps = {
  config: ConfigurationProperty & { default?: string };
  className?: string;
  disabled?: boolean;
  skipRequiredValidation?: boolean;
  formFieldName?: string;
  name: string;
};
export function ConfigField({
  className,
  config,
  disabled,
  skipRequiredValidation,
  formFieldName = 'configuration',
  name,
}: ConfigFieldProps) {
  const { name: label, description } = config;

  return (
    <div className={className}>
      <Controller
        name={`${formFieldName}.${name}`}
        rules={{
          required: !skipRequiredValidation && isRequired(name) ? `${label} is required` : false,
        }}
        defaultValue={config['default'] || ''}
        render={({ field: { ref, ...rest }, fieldState }) => (
          <Input
            {...rest}
            label={`${label}${isRequired(name) ? '*' : ''}`}
            error={!!fieldState.error}
            inputRef={ref}
            hint={fieldState.error?.message || description}
            disabled={disabled}
            noMarginBottom
          />
        )}
      />
    </div>
  );
}
