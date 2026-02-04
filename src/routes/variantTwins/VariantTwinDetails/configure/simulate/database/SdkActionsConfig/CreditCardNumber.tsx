import { useIntl } from 'react-intl';

import { messages } from './messages';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';
import FormSelect from 'components/form/FormSelect';

export function CreditCardNumber({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { creditCardType } = extractActionNamesAndConfigs(actionConfig);

  return (
    <FormSelect
      name={`config.${creditCardType.name}`}
      label={intl.formatMessage(messages[creditCardType.name])}
      defaultValue={
        (creditCardType.config.defaultValue as unknown as string) ??
        creditCardType.config.options?.[0]
      }
      options={creditCardType.config.options?.map((cardTypeOption) => ({
        label: cardTypeOption,
        value: cardTypeOption,
      }))}
      hint={intl.formatMessage(messages.creditCardTypeHint)}
    />
  );
}
