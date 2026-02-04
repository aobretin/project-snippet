import { useCallback, useEffect, useMemo, useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ArrowUpOnSquareIcon, ArrowDownOnSquareIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';
import { ExportType, FieldTypeRiskFactor, RiskScoreCategory, RiskScoreConfig } from 'api-gen/api';
import * as yup from 'yup';
import orderBy from 'lodash.orderby';
import mergeWith from 'lodash.mergewith';

import Button from 'components/Button/Button';
import FormWrapper from 'components/form/FormWrapper';
import ImportFileModal from 'components/ImportFileModal/ImportFileModal';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { PermissionWrapper } from 'components/PermissionWrapper';
import Tabs, { TabsData } from 'components/Tabs/Tabs';
import H2 from 'components/Text/H2';
import { useNotifications } from 'lib/contexts/notifications';
import { SecurityProvider } from 'lib/contexts/security';
import { useExport } from 'lib/export';
import { DataEmbassyPermissions } from 'lib/useAuth';
import { ImportedEntityType } from 'models/import';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import { useUpdateRiskScoreProfile } from 'query/riskScore/mutations';
import { useGetRiskScore } from 'query/riskScore/queries';

import RiskScoreCategories from './RiskScoreCategories';
import RiskScoreFactors from './RiskScoreFactors';
import RiskScoreTable from './RiskScoreTable';
import { DEFAULT_VALUES, MAX_VALUE, MIN_VALUE, RISK_SCORE_TABS } from './riskScoreUtils';
import { messages } from './messages';
import { mapOptionsForMetaData } from 'components/form/FormMetaDataSelector';

const MAX_CATEGORY_NAME_LENGTH = 50;

const runCategoriesValidations = (
  fieldValue: number,
  fieldKey: string,
  createError: (params?: yup.CreateErrorOptions) => yup.ValidationError,
  intl: IntlShape
) => [
  ([mid, low]: [RiskScoreCategory, RiskScoreCategory]) => {
    return (
      (fieldValue > +low[fieldKey] && fieldValue > +mid[fieldKey]) ||
      createError({
        message: intl.formatMessage(messages.valueAboveError, { min: mid[fieldKey] }),
      })
    );
  },
  ([high, low]: [RiskScoreCategory, RiskScoreCategory]) => {
    return (
      (fieldValue > +low[fieldKey] && fieldValue < +high[fieldKey]) ||
      createError({
        message: intl.formatMessage(messages.valueBetweenError, {
          min: low[fieldKey],
          max: high[fieldKey],
        }),
      })
    );
  },
  ([high, mid]: [RiskScoreCategory, RiskScoreCategory]) => {
    return (
      (fieldValue < +mid[fieldKey] && fieldValue < +high[fieldKey]) ||
      createError({
        message: intl.formatMessage(messages.valueBelowError, { max: mid[fieldKey] }),
      })
    );
  },
];

const isFloat = (n: number) => Number(n) === n && n % 1 !== 0;
const hasOnlyTwoDecimals = (n: number) => n.toString().split('.')[1].length <= 2;

const generateCommonValidation = (intl: IntlShape) =>
  yup
    .number()
    .transform((cv: unknown, ov: unknown) =>
      typeof ov === 'string' && ov.trim() === '' ? undefined : cv
    )
    .test({
      name: 'testOnlyTwoDecimals',
      test(value, { createError }) {
        if (typeof value === 'undefined') return true;

        const isFloatNumber = isFloat(value);

        return (
          !isFloatNumber ||
          (isFloatNumber && hasOnlyTwoDecimals(value)) ||
          createError({
            message: intl.formatMessage(messages.moreThanTwoDecimalsError),
          })
        );
      },
    })
    .required(intl.formatMessage(messages.fieldRequiredError))
    .typeError(intl.formatMessage(messages.fieldNumberError))
    .positive(intl.formatMessage(messages.fieldPositiveError))
    .min(MIN_VALUE, intl.formatMessage(messages.fieldMinError, { min: MIN_VALUE }))
    .max(MAX_VALUE, intl.formatMessage(messages.fieldMaxError, { max: MAX_VALUE }));

const sortCategories = (data: RiskScoreConfig): RiskScoreConfig => {
  return {
    ...data,
    categories: orderBy(data.categories, ['minimumValue'], ['desc']),
  };
};

const createTabs = (intl: IntlShape): TabsData[] => {
  return [
    {
      label: intl.formatMessage(messages.riskFactors),
      value: RISK_SCORE_TABS.RISK_FACTORS,
      content: <RiskScoreFactors />,
      panelClassName: 'p-0 pt-4 ',
    },
    {
      label: intl.formatMessage(messages.riskCategories),
      value: RISK_SCORE_TABS.RISK_CATEGORIES,
      content: <RiskScoreCategories />,
      panelClassName: 'p-0 pt-4',
    },
  ];
};

export default function RiskScoreProfile() {
  const intl = useIntl();
  const { data } = useGetRiskScore();

  const riskScoreProfile = useMemo(() => data?.data ?? DEFAULT_VALUES, [data]);
  const tabs = useMemo(() => createTabs(intl), [intl]);
  const { addNotification } = useNotifications();
  const queryClient = useQueryClient();

  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);
  const [defaultValues, setDefaultValues] = useState<RiskScoreConfig>(DEFAULT_VALUES);

  const [activeTab, setActiveTab] = useState<RISK_SCORE_TABS>(RISK_SCORE_TABS.RISK_FACTORS);

  const { mutate: callUpdateRiskScore, isPending: isUpdating } = useUpdateRiskScoreProfile();

  const callExport = useExport(
    'Risk Score Profile -',
    intl.formatMessage(messages.networkErrorDownload)
  );

  const formatDataForTags = (riskScoreData: RiskScoreConfig): RiskScoreConfig => {
    return {
      ...riskScoreData,
      lowCardinalityFieldTags: mapOptionsForMetaData(riskScoreData.lowCardinalityFieldTags),
      fieldTypeRiskFactors: riskScoreData.fieldTypeRiskFactors.map((factor) => ({
        ...factor,
        identifiersFieldTags: mapOptionsForMetaData(factor.identifiersFieldTags),
      })),
    };
  };

  const form = useForm<RiskScoreConfig>({
    mode: 'onChange',
    shouldUnregister: false,
    defaultValues: formatDataForTags(DEFAULT_VALUES),
    // this is a very complex validation an TS does not play nice
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    resolver: yupResolver(
      yup.object().shape({
        coreProtectionFactors: yup.object().shape({
          clearText: generateCommonValidation(intl),
          pseudonymized: generateCommonValidation(intl),
          transformed: generateCommonValidation(intl),
        }),
        lowCardinalityFactors: yup.object().shape({
          clearText: generateCommonValidation(intl),
          pseudonymized: generateCommonValidation(intl),
          transformed: generateCommonValidation(intl),
        }),
        pseudonymizedFieldBonus: yup.object().shape({
          clearText: generateCommonValidation(intl),
          pseudonymized: generateCommonValidation(intl),
          transformed: generateCommonValidation(intl),
        }),
        fieldTypeRiskFactors: yup.array().of(
          yup.object().shape({
            identifierValue: generateCommonValidation(intl),
          })
        ),
        categories: yup.array().of(
          yup.object().shape({
            name: yup
              .string()
              .trim()
              .required(intl.formatMessage(messages.fieldRequiredError))
              .max(
                MAX_CATEGORY_NAME_LENGTH,
                intl.formatMessage(messages.categoryNameMaxLengthError, {
                  length: MAX_CATEGORY_NAME_LENGTH,
                })
              ),
            minimumValue: generateCommonValidation(intl).test({
              name: 'testCategoriesRangesMinimum',
              test(value, { createError, options }) {
                const index = (options as Record<string, unknown>).index as number;
                const clonedCategories = [...form.getValues().categories] as [
                  RiskScoreCategory,
                  RiskScoreCategory,
                ];
                clonedCategories.splice(index, 1);

                return runCategoriesValidations(value!, 'minimumValue', createError, intl)[index](
                  clonedCategories
                );
              },
            }),
            cumulativeThreshold: generateCommonValidation(intl).test({
              name: 'testCategoriesRangesCumulative',
              test(value, { createError, options }) {
                const index = (options as Record<string, unknown>).index as number;
                const clonedCategories = [...form.getValues().categories] as [
                  RiskScoreCategory,
                  RiskScoreCategory,
                ];
                clonedCategories.splice(index, 1);

                return runCategoriesValidations(value!, 'cumulativeThreshold', createError, intl)[
                  index
                ](clonedCategories);
              },
            }),
          })
        ),
      })
    ),
  });

  const { reset, trigger, handleSubmit, formState } = form;
  const { errors } = formState;

  const resetValuesToPreviousDefault = () => {
    reset(defaultValues);
  };

  const processFormData = useCallback(
    (newData?: RiskScoreConfig) => {
      const sortedData = formatDataForTags(sortCategories(newData ?? riskScoreProfile));

      reset(sortedData);
      setDefaultValues(sortedData);
      trigger();
    },
    [riskScoreProfile, reset, setDefaultValues, trigger]
  );

  const handleSaveRiskScore = async (formValues: RiskScoreConfig) => {
    const cloneDefaultValues = JSON.parse(JSON.stringify(defaultValues));
    const mergedValues = mergeWith(
      cloneDefaultValues,
      formValues,
      (objValue: FieldTypeRiskFactor[], srcValue: FieldTypeRiskFactor[]) => {
        if (Array.isArray(objValue)) {
          return srcValue.map((o, i) => ({
            ...objValue[i],
            ...o,
          }));
        }
      }
    );

    callUpdateRiskScore(mergedValues, {
      onSuccess() {
        addNotification({
          message: intl.formatMessage(messages.successUpdatedRiskScoreProfileMessage),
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
  };

  useEffect(() => {
    if (Object.keys(riskScoreProfile).length) processFormData();
  }, [processFormData, riskScoreProfile]);

  const shouldBeDisabled = !!Object.keys(errors).length || isUpdating;

  return (
    <SecurityProvider requiredPermission={[DataEmbassyPermissions.CanManageRiskScoreProfiles]}>
      <PermissionWrapper>
        <div className="h-full">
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
                <Button variant="outlined" onClick={resetValuesToPreviousDefault}>
                  <FormattedMessage {...messages.resetButton} />
                </Button>
                <Button
                  onClick={handleSubmit(handleSaveRiskScore)}
                  disabled={shouldBeDisabled}
                  isLoading={isUpdating}
                >
                  <FormattedMessage {...messages.saveButton} />
                </Button>
                <Button onClick={() => setIsImportModalOpen(true)} variant="ghost">
                  <ArrowUpOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
                </Button>
                <Button onClick={() => callExport(ExportType.RiskScoreProfile)} variant="ghost">
                  <ArrowDownOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <ImportFileModal
            open={isImportModalOpen}
            onClose={() => setIsImportModalOpen(false)}
            onSuccess={() => {
              setIsImportModalOpen(false);
              queryClient.invalidateQueries({
                queryKey: ['getRiskScoreProfile'],
              });
            }}
            importedEntityType={ImportedEntityType.RiskScoreProfile}
          />
          <FormWrapper form={form}>
            <div>
              <RiskScoreTable />
              <Tabs
                tabClasses="w-auto py-3 px-4 rounded-none"
                data={tabs}
                activeTab={activeTab}
                variant="primary"
                onTabChange={(newTab) => setActiveTab(newTab as RISK_SCORE_TABS)}
              />
            </div>
          </FormWrapper>
        </div>
      </PermissionWrapper>
    </SecurityProvider>
  );
}
