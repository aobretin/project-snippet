import { useIntl } from 'react-intl';
import { messages } from './messages';
import FormInput from 'components/form/FormInput';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';

export function DateActionConfig({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { pattern } = extractActionNamesAndConfigs(actionConfig);

  return (
    <FormInput
      name={`config[${pattern.name}]`}
      label={pattern.name}
      defaultValue={pattern.config.defaultValue as unknown as string}
      rules={{
        required: intl.formatMessage(messages.configFieldRequredError),
      }}
      hint={intl.formatMessage(messages.patternHint)}
    />
  );
}
