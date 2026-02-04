import { useIntl } from 'react-intl';

import { messages } from './messages';
import { isInt } from 'lib/utils';
import FormInput from 'components/form/FormInput';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';

export function DateOfBirth({ actionConfig, configForm }: SimulateActionProps) {
  const intl = useIntl();
  const { minimumAge, maximumAge, pattern } = extractActionNamesAndConfigs(actionConfig);

  return (
    <>
      <FormInput
        name={`config[${minimumAge.name}]`}
        label={intl.formatMessage(messages[minimumAge.name])}
        defaultValue={minimumAge.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
          min: {
            value: 0,
            message: intl.formatMessage(messages.configFieldError),
          },
          validate: {
            isValid(v: string) {
              const maximumAgeValue = configForm.getValues(`config.${maximumAge.name}`);

              return (
                !maximumAgeValue ||
                parseInt(v, 10) < maximumAgeValue ||
                intl.formatMessage(messages.smallerThanError, { v: maximumAgeValue })
              );
            },
            isNumber(v: string) {
              return isInt(v) || intl.formatMessage(messages.configIntError);
            },
          },
        }}
        hint={intl.formatMessage(messages.minimumAgeHint)}
      />
      <FormInput
        name={`config[${maximumAge.name}]`}
        label={intl.formatMessage(messages[maximumAge.name])}
        defaultValue={maximumAge.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
          min: {
            value: 0,
            message: intl.formatMessage(messages.configFieldError),
          },
          validate: {
            isValid(v: string) {
              const minimumAgeValue = configForm.getValues(`config.${minimumAge.name}`);

              return (
                parseInt(v, 10) > minimumAgeValue ||
                intl.formatMessage(messages.biggerThanError, { v: minimumAgeValue })
              );
            },
            isNumber(v: string) {
              return isInt(v) || intl.formatMessage(messages.configIntError);
            },
          },
        }}
        hint={intl.formatMessage(messages.maximumAgeHint)}
      />
      <FormInput
        name={`config[${pattern.name}]`}
        label={pattern.name}
        defaultValue={pattern.config.defaultValue as unknown as string}
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.patternHint)}
      />
    </>
  );
}
