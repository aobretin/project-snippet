import { ConfigurationPropertyType } from 'api-gen/api';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import { Controller } from 'react-hook-form';
import {
  ConfigField,
  ConfigFieldProps,
} from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/ConfigField';
import { isRequired } from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/utils';

type VariantTwinConfigFieldProps = ConfigFieldProps & {
  inputFields: Array<{ name: string; source: string }>;
};

function isNotSelected(
  selected: Array<{ label: string; value: { name: string; source: string } }>
) {
  return (v: { name: string; source: string }) =>
    !selected.some((s) => s.value.name === v.name && s.value.source === v.source);
}

function toOption(field: { name: string; source: string }): {
  value: { name: string; source: string };
  label: string;
} {
  return { value: field, label: field.name };
}

/**
 * VariantTwinConfigField is different from ConfigField because it is used when we have access to the original
 * data. It shows a form element for InputFieldList inputs, and delegates everything else to ConfigField
 * @param {VariantTwinConfigFieldProps} props
 * @returns
 */
export default function VariantTwinConfigField(props: VariantTwinConfigFieldProps) {
  if (props.config.inputType !== ConfigurationPropertyType.InputFieldList) {
    return <ConfigField {...props} />;
  }

  const { config, className, name, formFieldName, inputFields } = props;

  const controlName = `${formFieldName}.${name}`;

  return (
    <div className={className}>
      <Controller
        name={controlName}
        rules={{ required: isRequired(config.name) ? `${config.name} is required` : false }}
        defaultValue={[]}
        render={({ field: { ref: _ref, ...field }, fieldState }) => (
          <FormPickerDropdown
            {...field}
            placeholder={config.name}
            required={isRequired(config.name)}
            hint={fieldState.error?.message || config.description}
            options={inputFields.filter(isNotSelected(field.value)).map(toOption)}
            isMulti
          />
        )}
      />
    </div>
  );
}
