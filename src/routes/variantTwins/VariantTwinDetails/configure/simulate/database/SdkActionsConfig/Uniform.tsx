import { useIntl } from 'react-intl';

import { messages } from './messages';
import FormInput from 'components/form/FormInput';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';

export function Uniform({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { a, b } = extractActionNamesAndConfigs(actionConfig);

  return (
    <>
      <FormInput
        name={`config[${a.name}]`}
        label={a.name}
        defaultValue={a.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.aHint)}
      />
      <FormInput
        name={`config[${b.name}]`}
        label={b.name}
        type="number"
        defaultValue={b.config.defaultValue as unknown as string}
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.bHint)}
      />
    </>
  );
}
