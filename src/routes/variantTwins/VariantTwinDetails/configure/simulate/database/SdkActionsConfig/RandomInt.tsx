import { useIntl } from 'react-intl';

import { messages } from './messages';
import { isInt } from 'lib/utils';
import FormInput from 'components/form/FormInput';
import FormSwitch from 'components/form/FormSwitch';
import { SimulateActionProps } from '../Database';
import { extractActionNamesAndConfigs } from './utils';

export function RandomInt({ actionConfig, configForm }: SimulateActionProps) {
  const intl = useIntl();
  const { min, max, unique } = extractActionNamesAndConfigs(actionConfig);

  return (
    <>
      <FormInput
        name={`config[${min.name}]`}
        label={min.name}
        defaultValue={min.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
          min: {
            value: 0,
            message: intl.formatMessage(messages.configFieldError),
          },
          validate: {
            isValid(v: string) {
              const maxValue = configForm.getValues(`config.${max.name}`);

              return (
                !maxValue ||
                parseInt(v, 10) < maxValue ||
                intl.formatMessage(messages.smallerThanError, { v: maxValue })
              );
            },
            isNumber(v: string) {
              return isInt(v) || intl.formatMessage(messages.configIntError);
            },
          },
        }}
        hint={intl.formatMessage(messages.minHint)}
      />
      <FormInput
        name={`config[${max.name}]`}
        label={max.name}
        defaultValue={max.config.defaultValue as unknown as string}
        type="number"
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
          min: {
            value: 0,
            message: intl.formatMessage(messages.configFieldError),
          },
          validate: {
            isValid(v: string) {
              const minValue = configForm.getValues(`config.${min.name}`);

              return (
                parseInt(v, 10) > minValue ||
                intl.formatMessage(messages.biggerThanError, { v: minValue })
              );
            },
            isNumber(v: string) {
              return isInt(v) || intl.formatMessage(messages.configIntError);
            },
          },
        }}
        hint={intl.formatMessage(messages.maxHint)}
      />
      <FormSwitch
        label={unique.name}
        defaultChecked={unique.config.defaultValue as unknown as boolean}
        name={`config[${unique.name}]`}
        hint={intl.formatMessage(messages.uniqueHint)}
      />
    </>
  );
}
