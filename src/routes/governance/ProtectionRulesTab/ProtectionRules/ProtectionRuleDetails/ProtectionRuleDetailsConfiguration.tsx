import { FormProvider, UseFormReturn } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import Switch from 'components/Switch/Switch';
import CardHeader from 'components/layout/CardHeader/CardHeader';

import Configuration from '../CreateProtectionRule/Configuration';
import { StepTwoValues } from '../CreateProtectionRule/form';

import { messages } from './messages';

interface ProtectionRuleDetailsConfigurationProps {
  form: UseFormReturn<StepTwoValues>;
  isEnabled: boolean;
  handleEnabledToggle: () => void;
}

export default function ProtectionRuleDetailsConfiguration({
  form,
  isEnabled,
  handleEnabledToggle,
}: ProtectionRuleDetailsConfigurationProps) {
  const intl = useIntl();

  return (
    <div className="flex flex-col gap-3">
      <FormProvider {...form}>
        <CardHeader
          title={
            <div>
              <h1>
                <FormattedMessage {...messages.configurationTitle} />
              </h1>
            </div>
          }
        >
          <div className="flex gap-2 items-center text-[14px] font-medium">
            <Switch
              label={intl.formatMessage(messages.enabled)}
              checked={isEnabled}
              onChange={handleEnabledToggle}
            />
          </div>
        </CardHeader>

        <Configuration form={form} />
      </FormProvider>
    </div>
  );
}
