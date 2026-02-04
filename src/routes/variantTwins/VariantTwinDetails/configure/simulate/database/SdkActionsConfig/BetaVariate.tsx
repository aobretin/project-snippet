import { useIntl } from 'react-intl';
import { messages } from './messages';
import FormInput from 'components/form/FormInput';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';

export function BetaVariate({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { alpha, beta } = extractActionNamesAndConfigs(actionConfig);

  return (
    <>
      <FormInput
        name={`config[${alpha.name}]`}
        label={alpha.name}
        defaultValue={alpha.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
          min: {
            value: 1,
            message: intl.formatMessage(messages.biggerThanError, { v: 1 }),
          },
        }}
        hint={intl.formatMessage(messages.alphaHint)}
      />
      <FormInput
        name={`config[${beta.name}]`}
        label={beta.name}
        defaultValue={beta.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
          min: {
            value: 1,
            message: intl.formatMessage(messages.biggerThanError, { v: 1 }),
          },
        }}
        hint={intl.formatMessage(messages.betaHint)}
      />
    </>
  );
}
