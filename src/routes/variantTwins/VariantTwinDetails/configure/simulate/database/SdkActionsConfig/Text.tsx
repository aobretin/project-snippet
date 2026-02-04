import { useIntl } from 'react-intl';

import { messages } from './messages';
import { isInt } from 'lib/utils';
import FormInput from 'components/form/FormInput';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';

export function Text({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { approximateNumChars } = extractActionNamesAndConfigs(actionConfig);

  return (
    <FormInput
      name={`config[${approximateNumChars.name}]`}
      label={intl.formatMessage(messages[approximateNumChars.name])}
      defaultValue={approximateNumChars.config.defaultValue as unknown as string}
      type="number"
      rules={{
        required: intl.formatMessage(messages.configFieldRequredError),
        min: {
          value: 0,
          message: intl.formatMessage(messages.configFieldError),
        },
        validate: {
          isNumber(v: string) {
            return isInt(v) || intl.formatMessage(messages.configIntError);
          },
        },
      }}
      hint={intl.formatMessage(messages.approximateNumCharsHint)}
    />
  );
}
