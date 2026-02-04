import { useIntl } from 'react-intl';

import { messages } from './messages';
import FormDatepicker from 'components/form/FormDatepicker';
import FormInput from 'components/form/FormInput';
import { extractActionNamesAndConfigs } from './utils';
import { SimulateActionProps } from '../Database';
import dayjs from 'dayjs';

export function DateBetween({ actionConfig, configForm }: SimulateActionProps) {
  const intl = useIntl();
  const { startDate, endDate, pattern } = extractActionNamesAndConfigs(actionConfig);

  const startDateValue = configForm.watch(`config.${startDate.name}`);

  return (
    <>
      <FormDatepicker
        label={intl.formatMessage(messages.chooseStartDatePlaceholder)}
        defaultDates={
          startDate.config.defaultValue
            ? [new Date(startDate.config.defaultValue as unknown as Date)]
            : []
        }
        name={`config.${startDate.name}`}
        customOnChange={(dates) => {
          configForm.setValue(`config.${startDate.name}`, dates[0] as never);
        }}
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.startDateHint)}
      />

      <FormDatepicker
        label={intl.formatMessage(messages.chooseEndDatePlaceholder)}
        minDate={startDateValue ? new Date(startDateValue as unknown as Date) : undefined}
        disabled={!endDate.config.defaultValue && !dayjs(startDateValue).isValid()}
        defaultDates={
          endDate.config.defaultValue
            ? [new Date(endDate.config.defaultValue as unknown as Date)]
            : []
        }
        customOnChange={(dates) => {
          configForm.setValue(`config.${endDate.name}`, dates[0] as never);
          configForm.trigger();
        }}
        name={`config.${endDate.name}`}
        rules={{
          required: intl.formatMessage(messages.configFieldRequredError),
        }}
        hint={intl.formatMessage(messages.endDatehint)}
      />

      <FormInput
        name={`config.${pattern.name}`}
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
