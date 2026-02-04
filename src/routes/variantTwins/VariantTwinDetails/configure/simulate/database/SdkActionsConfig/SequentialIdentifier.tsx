import { useIntl } from 'react-intl';

import { messages } from './messages';
import { isInt } from 'lib/utils';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';
import FormInput from 'components/form/FormInput';

export function SequentialIdentifier({ actionConfig }: SimulateActionProps) {
  const intl = useIntl();
  const { start } = extractActionNamesAndConfigs(actionConfig);

  return (
    <FormInput
      name={`config[${start.name}]`}
      label={start.name}
      defaultValue={start.config.defaultValue as unknown as string}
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
      hint={intl.formatMessage(messages.startHint)}
    />
  );
}
