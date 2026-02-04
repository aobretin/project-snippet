import { useCallback, useEffect, useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { useFieldArray, useForm } from 'react-hook-form';
import { MultiValue, SingleValue } from 'react-select';
import * as yup from 'yup';
import { KAnonymityRule, MetaData } from 'api-gen';
import { ExportType, MetaDataCategory } from 'api-gen/api';
import { useQueryClient } from '@tanstack/react-query';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  PlusIcon,
  TrashIcon,
  ArrowDownOnSquareIcon,
  ArrowUpOnSquareIcon,
} from '@heroicons/react/24/outline';

import Button from 'components/Button/Button';
import FormInput from 'components/form/FormInput';
import FormPickerDropdown, { MultiSelectOption } from 'components/form/FormPickerDropdown';
import FormWrapper from 'components/form/FormWrapper';
import H2 from 'components/Text/H2';
import ImportFileModal from 'components/ImportFileModal/ImportFileModal';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { useMetaData } from 'hooks/metaData/useMetaData';
import { ImportedEntityType } from 'models/import';
import { NotificationTypes } from 'models/notifications';
import { useNotifications } from 'lib/contexts/notifications';
import { useExport } from 'lib/export';
import { withFormattedApiError } from 'query/api';
import { useUpdateKAnonymityRule } from 'query/kAnonymityRules/mutations';
import { useGetKAnonymityRuleQuery } from 'query/kAnonymityRules/queries';

import { messages } from './messages';

export type KAnonymityRuleCreate = Omit<KAnonymityRule, 'id'>;

type KAnonymityRuleForm = {
  fieldTags?: Array<MultiSelectOption>;
  id?: string;
  minimumValue: number;
  ruleOverrides: Array<{ useCases: Array<MultiSelectOption>; overrideMinimumValue: number }>;
};

export const DEFAULT_K_ANONYMITY_THRESHOLD_VALUE = 5;
export const MAX_K_ANONYMITY_THRESHOLD_VALUE = 2147483647;
const DEFAULT_OVERRIDE_VALUES = {
  overrideMinimumValue: DEFAULT_K_ANONYMITY_THRESHOLD_VALUE,
  useCases: [],
};

const tagToOption = ({ _id, value }: MetaData) =>
  ({
    value: _id,
    label: value,
    key: _id,
  }) as MultiSelectOption;
const optionToTag = ({ value, label }) => ({ _id: value, value: label });
const ruleToForm = ({ fieldTags, ruleOverrides, ...rest }: KAnonymityRule) => {
  return {
    ...rest,
    fieldTags: fieldTags?.map(tagToOption),
    ruleOverrides: ruleOverrides.map(({ overrideMinimumValue, useCases, ...restOverrides }) => ({
      ...restOverrides,
      overrideMinimumValue,
      useCases: useCases.map(tagToOption),
    })),
  } as KAnonymityRuleForm;
};
const formToRule = ({ fieldTags, ruleOverrides, ...rest }: KAnonymityRuleForm) => {
  return {
    ...rest,
    fieldTags: fieldTags?.map((o) => ({
      ...optionToTag(o),
      category: MetaDataCategory.FieldType,
    })),
    ruleOverrides: ruleOverrides.map(({ overrideMinimumValue, useCases, ...restOverrides }) => ({
      ...restOverrides,
      overrideMinimumValue,
      useCases: useCases.map((o) => ({
        ...optionToTag(o),
        category: MetaDataCategory.UseCase,
      })),
    })),
  } as KAnonymityRule;
};

const getFormSchema = (intl: IntlShape) => {
  const kThresholdValidationSchema = yup
    .number()
    .integer(intl.formatMessage(messages.kAnonymityThresholdIntegerError))
    .positive(intl.formatMessage(messages.kAnonymityThresholdPositiveError))
    .max(
      MAX_K_ANONYMITY_THRESHOLD_VALUE,
      intl.formatMessage(messages.kAnonymityThresholdMaxError, {
        v: MAX_K_ANONYMITY_THRESHOLD_VALUE,
      })
    )
    .typeError(intl.formatMessage(messages.kAnonymityThresholdRequiredError))
    .required();

  return yup.object().shape({
    minimumValue: kThresholdValidationSchema,
    ruleOverrides: yup
      .array()
      .of(
        yup.object().shape({
          overrideMinimumValue: kThresholdValidationSchema,
          useCases: yup
            .array()
            .min(1, intl.formatMessage(messages.kAnonymityThresholdUseCasesError))
            .required(),
        })
      )
      .required(),
  });
};

export default function KAnonymityRules() {
  const { getMetaDataByCategory } = useMetaData();
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);
  const fieldTags = getMetaDataByCategory(MetaDataCategory.FieldType).map(tagToOption);
  const useCases = getMetaDataByCategory(MetaDataCategory.UseCase).map(tagToOption);
  const { addNotification } = useNotifications();
  const intl = useIntl();
  const { data } = useGetKAnonymityRuleQuery();
  const { mutate: updateKAnonymityRule, isPending: isSaving } = useUpdateKAnonymityRule();
  const queryClient = useQueryClient();

  const callExport = useExport(
    'K-Anonymity Rules -',
    intl.formatMessage(messages.networkErrorDownload)
  );

  const form = useForm<KAnonymityRuleForm>({
    mode: 'onChange',
    defaultValues: {
      fieldTags: [],
      minimumValue: DEFAULT_K_ANONYMITY_THRESHOLD_VALUE,
      ruleOverrides: [],
    },
    resolver: yupResolver(getFormSchema(intl)),
  });

  const { setValue, reset, trigger, handleSubmit, control, watch, formState } = form;
  const { errors } = formState;
  const { fields, remove, append } = useFieldArray({
    control,
    name: 'ruleOverrides',
  });

  useEffect(() => {
    data?.data && reset(ruleToForm(data.data));
  }, [data?.data, reset]);

  const handleSaveKAnonymityRules = useCallback(
    async (formValues: KAnonymityRuleForm) => {
      updateKAnonymityRule(formToRule(formValues), {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.kAnonymityRulesSuccessUpdate),
            type: NotificationTypes.SUCCESS,
          });
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      });
    },
    [updateKAnonymityRule, addNotification, intl]
  );

  const handleUpdateFieldTags = useCallback(
    (
      name: Parameters<typeof setValue>[0],
      options: SingleValue<MultiSelectOption> | MultiValue<MultiSelectOption>
    ) => {
      setValue(name, options as Parameters<typeof setValue>[1]);
      trigger(name);
    },
    [setValue, trigger]
  );

  const handleImportKAnonymityRuleSuccess = useCallback(async () => {
    setIsImportModalOpen(false);
    queryClient.invalidateQueries({
      queryKey: ['getKAnonymityRule'],
    });

    addNotification({
      message: intl.formatMessage(messages.successImportedKRuleMessage),
      type: NotificationTypes.SUCCESS,
    });
  }, [setIsImportModalOpen, queryClient, addNotification, intl]);

  const saveDisabled = !!Object.keys(errors).length || isSaving;

  return (
    <>
      <CardHeader
        hasBorder={false}
        className="!mb-0"
        title={
          <H2>
            <FormattedMessage {...messages.title} />
          </H2>
        }
      >
        <div className="w-full flex flex-1">
          <div className="flex gap-2 ml-auto items-center">
            <Button
              onClick={handleSubmit(handleSaveKAnonymityRules)}
              disabled={saveDisabled}
              isLoading={isSaving}
            >
              <FormattedMessage {...messages.save} />
            </Button>
            <Button onClick={() => setIsImportModalOpen(true)} variant="ghost">
              <ArrowUpOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
            </Button>
            <Button onClick={() => callExport(ExportType.KAnonymityRule)} variant="ghost">
              <ArrowDownOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <FormWrapper form={form} className="max-w-[600px]">
        <div className="border-b border-primary-gray-40 pb-6">
          <div className="font-medium leading-6 h-6 text-ellipsis whitespace-nowrap overflow-hidden">
            <FormattedMessage {...messages.fieldRuleLabel} />{' '}
          </div>
          <div className="text-primary-gray-400 leading-4 text-minor mb-2 whitespace-pre-wrap line-clamp-2">
            <FormattedMessage {...messages.fieldRuleDescription} />{' '}
          </div>
          <FormPickerDropdown
            isMulti
            name="fieldTags"
            onChange={(opts) => handleUpdateFieldTags('fieldTags', opts)}
            value={watch(`fieldTags`)}
            options={fieldTags}
            placeholder={intl.formatMessage(messages.fieldTypeLabel)}
            disableCreate
          />
        </div>
        <div className="border-b border-primary-gray-40 pb-6">
          <div className="font-medium leading-6 h-6 text-ellipsis whitespace-nowrap overflow-hidden">
            <FormattedMessage {...messages.thresholdRuleLabel} />{' '}
          </div>
          <div className="text-primary-gray-400 leading-4 text-minor mb-2 whitespace-pre-wrap line-clamp-2">
            <FormattedMessage {...messages.thresholdRuleDescription} />{' '}
          </div>
          <FormInput
            label={intl.formatMessage(messages.minimumThresholdLabel)}
            name="minimumValue"
            defaultValue="5"
            type="number"
          />
        </div>
        <div>
          <div className="font-medium leading-6 h-6 text-ellipsis whitespace-nowrap overflow-hidden">
            <FormattedMessage {...messages.thresholdOverrideLabel} />{' '}
          </div>
          <div className="text-primary-gray-400 leading-4 text-minor mb-2 whitespace-pre-wrap line-clamp-2">
            <FormattedMessage {...messages.thresholdOverrideDescription} />{' '}
          </div>
          {fields.map((field, index) => {
            return (
              <div className="flex gap-4 mb-2 align-top" key={field.id}>
                <div className="flex-1 basis-2/3">
                  <FormPickerDropdown
                    isMulti
                    name={`ruleOverrides.${index}.useCases`}
                    defaultValue={watch(`ruleOverrides.${index}.useCases`)}
                    options={useCases}
                    placeholder={intl.formatMessage(messages.useCasesLabel)}
                    onChange={
                      /* istanbul ignore next */ (opts) =>
                        handleUpdateFieldTags(`ruleOverrides.${index}.useCases`, opts)
                    }
                    disableCreate
                  />
                </div>
                <div className="flex-1 basis-1/4">
                  <FormInput
                    name={`ruleOverrides.${index}.overrideMinimumValue`}
                    label={intl.formatMessage(messages.minimumThresholdLabel)}
                    type="number"
                  />
                </div>
                <div className="flex">
                  <Button
                    onClick={() => remove(index)}
                    variant="ghost"
                    isIconButton
                    className="h-10 w-10"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            );
          })}
          <div className="flex pt-4">
            <Button variant="ghost" onClick={() => append(DEFAULT_OVERRIDE_VALUES)} isIconButton>
              <PlusIcon className="h-5 w-5" />
              <FormattedMessage {...messages.addRule} />
            </Button>
          </div>
        </div>
      </FormWrapper>
      <ImportFileModal
        open={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onSuccess={handleImportKAnonymityRuleSuccess}
        importedEntityType={ImportedEntityType.KAnonymityRules}
      />
    </>
  );
}
