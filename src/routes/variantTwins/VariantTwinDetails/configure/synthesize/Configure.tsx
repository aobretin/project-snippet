import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { useFieldArray, useForm } from 'react-hook-form';
import {
  SynthesisAction,
  SynthesisColumnConfig,
  SynthesisProfile,
  SyntheticVariantTwinConfig,
  VariantTwinApprovalStatus,
} from 'api-gen/api';

import Button from 'components/Button/Button';
import FormInput from 'components/form/FormInput';
import FormSelect from 'components/form/FormSelect';
import FormWrapper from 'components/form/FormWrapper';
import { SelectOption } from 'components/Select/Select';
import Table, { Header } from 'components/Table/Table';
import Body1 from 'components/Text/Body1';
import H2 from 'components/Text/H2';
import { useNotifications } from 'lib/contexts/notifications';
import { getRawSimpleType, uppercaseFirstLetter } from 'lib/variantTwins';
import { NotificationTypes } from 'models/notifications';
import { SchemaFieldRaw, SchemaFieldType, VariantTwinWithGenericConfig } from 'models/variantTwins';
import { useUpdateConfigVariantTwin } from 'query/variantTwins/mutations';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import { DEFAULT_NO_OF_RECORDS } from 'routes/variantTwins/constants';

import { messages } from './messages';

interface ConfigureOutputValues {
  numberOfRecords: number;
  profile: SynthesisProfile;
  piiEnabled: boolean;
  fields: {
    name: string;
    type: SchemaFieldType;
    action: SynthesisAction;
  }[];
  configOverride: string | undefined;
}

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'field',
    label: intl.formatMessage(messages.field),
    hideSort: true,
  },
  {
    name: 'dataType',
    label: intl.formatMessage(messages.dataType),
    hideSort: true,
  },
  {
    name: 'actions',
    label: intl.formatMessage(messages.actions),
    hideSort: true,
  },
];

export default function Configure() {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const { variantTwin: variantTwinWithAllConfigs, isProcessing } =
    usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const variantTwin =
    variantTwinWithAllConfigs as VariantTwinWithGenericConfig<SyntheticVariantTwinConfig>;
  const fields = variantTwin.dataSet?.schema?.fields as SchemaFieldRaw[];
  const records = variantTwin.dataSet?.records ?? DEFAULT_NO_OF_RECORDS;
  const synthesizeActionConfig = variantTwin.config.synthesizeActionConfig;
  const isVariantTwinApproved = variantTwin.approvalStatus === VariantTwinApprovalStatus.Approved;

  const { mutate: callUpdateConfigVariantTwin, isPending: isUpdating } =
    useUpdateConfigVariantTwin();

  const form = useForm<ConfigureOutputValues>({
    mode: 'onChange',
    defaultValues: {
      numberOfRecords: synthesizeActionConfig.size >= 0 ? synthesizeActionConfig.size : records,
      profile: synthesizeActionConfig.profile ?? SynthesisProfile.Fast,
      configOverride: synthesizeActionConfig.configOverride ?? undefined,
      fields: fields?.map((field) => {
        const configField = synthesizeActionConfig.columnActions[field.name];
        const type = getRawSimpleType(field.type);

        return {
          name: field.name,
          type: typeof type === 'string' ? uppercaseFirstLetter(type) : type,
          action: configField?.action ?? SynthesisAction.Synthesize,
        };
      }),
    },
  });

  const { fields: synthFields } = useFieldArray({
    control: form.control,
    name: 'fields',
  });

  const generateOptions = (
    optionsEnum: typeof SynthesisAction | typeof SynthesisProfile
  ): SelectOption[] => {
    return Object.values(optionsEnum)
      .filter((optionValue) => optionValue !== SynthesisAction.CopyAsIs)
      .map((option: SynthesisAction | SynthesisProfile) => ({
        label: intl.formatMessage(messages[option]),
        value: option,
      }));
  };

  const handleSave = (values: ConfigureOutputValues) => {
    callUpdateConfigVariantTwin(
      {
        id: variantTwin.id,
        actionConfig: {
          type: 'SYNTHESIZE',
          size: values.numberOfRecords,
          profile: values.profile,
          // enable this when we have the ability to override the config
          // configOverride: values.configOverride,
          columnActions: Object.fromEntries(
            values.fields.map((field) => [
              [field.name],
              {
                action: field.action,
                enablePii: true,
              } as SynthesisColumnConfig,
            ])
          ),
        },
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.updateConfigSuccessMessage),
            type: NotificationTypes.SUCCESS,
          });
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.updateConfigErrorMessage),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <div className="text-black h-full">
      <div className="pt-2 pb-4">
        <H2>
          <FormattedMessage {...messages.title} />
        </H2>
        <Body1>
          <FormattedMessage {...messages.subtitle} />
        </Body1>
      </div>

      <FormWrapper form={form}>
        <div className="flex justify-between">
          <span />
          <div className="flex gap-4 w-[500px]">
            <FormInput
              className="flex-none"
              label={intl.formatMessage(messages.numberOfRecords)}
              name="numberOfRecords"
              type="number"
              disabled={isProcessing || isVariantTwinApproved}
              rules={{
                min: {
                  value: 1,
                  message: intl.formatMessage(messages.recordsNoPositiveError),
                },
                required: intl.formatMessage(messages.recordsNoRequredError),
              }}
            />
            <FormSelect
              className="flex-none"
              name="profile"
              options={generateOptions(SynthesisProfile)}
              disabled={isProcessing || isVariantTwinApproved}
            />
            <Button
              className="flex-none"
              onClick={form.handleSubmit(handleSave)}
              isLoading={isUpdating}
              disabled={isUpdating || isProcessing || isVariantTwinApproved}
            >
              <FormattedMessage {...messages.save} />
            </Button>
          </div>
        </div>
        {synthFields.length ? (
          <Table
            headers={generateTableHeader(intl)}
            rows={synthFields?.map((field, index) => {
              return {
                key: field.id,
                field: field.name,
                dataType: field.type,
                actions: (
                  <FormSelect
                    className="!border-0"
                    name={`fields[${index}].action`}
                    options={generateOptions(SynthesisAction)}
                    disabled={isVariantTwinApproved}
                  />
                ),
              };
            })}
          />
        ) : (
          <div className="text-title-4 text-center">
            {intl.formatMessage(messages.noDataToShow)}
          </div>
        )}
      </FormWrapper>
    </div>
  );
}
