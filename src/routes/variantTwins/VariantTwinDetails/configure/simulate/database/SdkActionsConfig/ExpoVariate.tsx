import { useIntl } from 'react-intl';

import { messages } from './messages';
import FormInput from 'components/form/FormInput';
import { extractActionNamesAndConfigs } from './utils';
import { SimulateActionProps } from '../Database';

export function ExpoVariate({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { lambd } = extractActionNamesAndConfigs(actionConfig);

  return (
    <FormInput
      name={`config.${lambd.name}`}
      label={lambd.name}
      defaultValue={lambd.config.defaultValue as unknown as string}
      type="number"
      rules={{
        required: intl.formatMessage(messages.configFieldRequredError),
      }}
      hint={intl.formatMessage(messages.lambdHint)}
    />
  );
}
