import { useState } from 'react';
import { useNavigate, useParams, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { FormProvider, useForm, WatchObserver } from 'react-hook-form';
import { isEqualWith } from 'lodash';
import { MenuItem, Tooltip } from '@material-tailwind/react';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Transformation, VariantTwin, VariantTwinApproach } from 'api-gen/api';
import clsx from 'clsx';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import Menu from 'components/Menu';
import { PROTECTION_RULE_DETAILS } from 'router/ids';
import { ProtectionRuleLoaderReturnType } from 'router/loaders/protectionRuleLoader';
import useVariantTwins from 'routes/variantTwins/useVariantTwins';

import {
  useGetExistingConfigurationValues,
  useSubmitDelete,
  useSubmitUpdate,
  WizardProvider,
} from '../CreateProtectionRule/wizard';
import { StepTwoValues } from '../CreateProtectionRule/form';
import EditProtectionRule from './EditProtectionRule';
import ProtectionRuleDetailsSidebar from './ProtectionRuleDetailsSidebar';
import ProtectionRuleDetailsConfiguration from './ProtectionRuleDetailsConfiguration';
import { messages } from './messages';

const configurationFieldNames = [
  'format',
  'prefix',
  'configuration',
  'action',
  'blockSize',
  'reversibility',
  'pseudonymize',
  'generationMethod',
  'optimizeFor',
  'pseudonymType',
  'enabled',
];

export default function ProtectionRuleDetails() {
  const intl = useIntl();
  const { data: protectionRule } = useRouteLoaderData(
    PROTECTION_RULE_DETAILS
  ) as ProtectionRuleLoaderReturnType;
  const navigate = useNavigate();
  const submit = useSubmitUpdate();
  const submitDelete = useSubmitDelete();
  const existingConfigurationValues = useGetExistingConfigurationValues(protectionRule);
  const { displayName, description, enabled, id } = protectionRule;
  const { protectionRuleSetId, protectionRuleId } = useParams();
  const { variantTwins } = useVariantTwins({});
  const [isEnabled, setIsEnabled] = useState<boolean>(enabled);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [deleteRuleId, setDeleteRuleId] = useState<string | null>(null);
  const pseudonymizedVariantTwins = variantTwins.filter(
    (variantTwin) => variantTwin.type === VariantTwinApproach.Pseudonymized
  );
  const isInUse = pseudonymizedVariantTwins.some((variantTwin: VariantTwin) =>
    variantTwin.config.transformations.some(
      (transformation: Transformation) => transformation.protectionRuleId === protectionRuleId
    )
  );

  const form = useForm<StepTwoValues>({
    mode: 'onBlur',
    defaultValues: {
      ...existingConfigurationValues,
      enabled: enabled,
    },
  });

  const {
    handleSubmit,
    formState: { isValid },
    watch,
  } = form;

  const currentFormValues = form.getValues();

  const watchedFields = configurationFieldNames.reduce((formData, fieldName) => {
    if (fieldName === 'blockSize') {
      formData[fieldName] =
        typeof watch(fieldName) === 'string'
          ? parseInt(watch(fieldName) as unknown as string)
          : watch(fieldName);
    } else {
      formData[fieldName] =
        watch(fieldName as unknown as WatchObserver<StepTwoValues>) || currentFormValues[fieldName];
    }
    return formData;
  }, {});

  const existingFields = configurationFieldNames.reduce((existingData, fieldName) => {
    existingData[fieldName] = existingConfigurationValues[fieldName];
    return existingData;
  }, {});

  const noChangesDetected = isEqualWith(existingFields, watchedFields);
  const isSaveButtonDisabled = !isValid || noChangesDetected;

  const handleEnabledToggle = () => {
    setIsEnabled(!isEnabled);
    form.setValue('enabled', !isEnabled);
  };

  const onSubmit = (formData: StepTwoValues) => {
    const updatedProtectionRule = {
      ...protectionRule,
      ...formData,
    };

    submit(updatedProtectionRule);
  };

  const configurationForm = (
    <div className="flex flex-col gap-3">
      <FormProvider {...form}>
        <ProtectionRuleDetailsConfiguration
          form={form}
          isEnabled={isEnabled}
          handleEnabledToggle={handleEnabledToggle}
        />
      </FormProvider>
    </div>
  );

  return (
    <WizardProvider
      protectionRuleSetId={protectionRuleSetId as string}
      protectionRuleId={protectionRuleId as string}
    >
      <TwoColumnLayout
        rightContent={configurationForm}
        leftContent={<ProtectionRuleDetailsSidebar protectionRule={protectionRule} />}
      >
        <CardHeader
          title={displayName}
          description={description}
          chip={{ label: intl.formatMessage(messages.protectionRule), color: 'bg-primary-blue-40' }}
          className="!pb-0 !mb-15"
          hasBorder={false}
        >
          <Button variant="outlined" onClick={() => navigate('..')}>
            <FormattedMessage {...messages.cancel} />
          </Button>
          <Button onClick={handleSubmit(onSubmit)} disabled={isSaveButtonDisabled}>
            <FormattedMessage {...messages.save} />
          </Button>
          <Menu
            handler={
              <Button variant="ghost" isIconButton>
                <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
              </Button>
            }
          >
            <MenuItem onClick={() => setIsEditModalOpen(true)}>
              <FormattedMessage {...messages.edit} />
            </MenuItem>
            {isInUse ? (
              <Tooltip
                content={intl.formatMessage(messages.disabledTooltipText)}
                className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
                placement="bottom-start"
              >
                <div>
                  <Button
                    variant="ghost"
                    disabled={isInUse}
                    onClick={() => setDeleteRuleId(id as string)}
                    className={clsx('text-primary-gray-700 pl-3')}
                  >
                    <FormattedMessage {...messages.delete} />
                  </Button>
                </div>
              </Tooltip>
            ) : (
              <MenuItem onClick={() => setDeleteRuleId(id as string)}>
                <FormattedMessage {...messages.delete} />
              </MenuItem>
            )}
          </Menu>
        </CardHeader>
        {isEditModalOpen && <EditProtectionRule onClose={() => setIsEditModalOpen(false)} />}
      </TwoColumnLayout>
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.delete)}
        confirmButtonAction={submitDelete}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteRuleId(null)}
        open={!!deleteRuleId}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </WizardProvider>
  );
}
