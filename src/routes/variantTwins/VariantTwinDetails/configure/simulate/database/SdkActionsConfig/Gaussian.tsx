import { useIntl } from 'react-intl';

import { messages } from './messages';
import { SimulateActionProps } from '../Database';
import FormInput from 'components/form/FormInput';
import { extractActionNamesAndConfigs } from './utils';

export function Gaussian({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { mu, std } = extractActionNamesAndConfigs(actionConfig);

  return (
    <>
      <FormInput
        name={`.config[${mu.name}]`}
        label={mu.name}
        defaultValue={mu.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.muHint)}
      />
      <FormInput
        name={`.config[${std.name}]`}
        label={std.name}
        type="number"
        defaultValue={std.config.defaultValue as unknown as string}
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.stdHint)}
      />
    </>
  );
}
