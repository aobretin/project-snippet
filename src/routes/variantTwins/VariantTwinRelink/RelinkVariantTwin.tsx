import { useCallback, useMemo, useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { useForm, UseFormReturn } from 'react-hook-form';
import { MetaDataCategory, VariantTwin } from 'api-gen/api';

import Button from 'components/Button/Button';
import { approaches } from 'components/Connectors/Approach';
import ConnectorsWrapper from 'components/Connectors/ConnectorsWrapper';
import useTestConnection from 'components/Connectors/JDBC/useTestConnection';
import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import FormRadio from 'components/form/FormRadio';
import FormSelect from 'components/form/FormSelect';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import H3 from 'components/Text/H3';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';
import { createDataForConnectors, formatCSVReturnValues } from 'lib/connectors';
import { useNotifications } from 'lib/contexts/notifications';
import { ConnectorsFormInputValues, JDBCFormValues, Source } from 'models/connectors';
import { MetaDataDropdownOptions } from 'models/metaData';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import { useUpdateRelinkingDetails } from 'query/dataSet/mutations';
import { useCreateVariantTwin } from 'query/variantTwins/mutations';
import { useFindOriginalVariantTwin } from 'query/variantTwinRecords/queries';

import { AboutProject } from '../VariantTwinCreate/AboutProject';
import useVariantTwins from '../useVariantTwins';
import { messages } from './messages';

type BasicFormValues = {
  name: string;
  mapping: string;
  description?: string;
  tags: MetaDataDropdownOptions[];
  source: Source;
  profileId?: string;
  dataSetId?: string;
  rddidRetrieve?: string;
  rddidValue?: string;
  rddidField?: string;
  originalDataSetId?: string;
  originalVariantTwinId?: string;
};

type DataSetMap = {
  [dsId: string]: {
    dsId: string;
    dsName: string;
    variantTwins: {
      id: string;
      name: string;
    }[];
  };
};

type SelectOptionProps = {
  label: string;
  value: string;
  disabled: boolean;
};

type VariantTwinRelinkFormValues = BasicFormValues & ConnectorsFormInputValues;

export default function RelinkVariantTwin() {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { projectId } = useParams();
  const [step, setStep] = useState(1);
  const { mutate: updateRelinkingDetails, isPending: isUpdateLoading } =
    useUpdateRelinkingDetails();
  const { fetch: findOriginalVariantTwin } = useFindOriginalVariantTwin();

  const { mutate: createVariantTwin, isPending: isCreateLoading } = useCreateVariantTwin();

  const { variantTwins } = useVariantTwins({
    projectId: projectId as string,
  });

  const isLoading = isCreateLoading || isUpdateLoading;

  const form = useForm<VariantTwinRelinkFormValues>({
    mode: 'onChange',
    shouldUnregister: true,
    defaultValues: {
      mapping: 'rddid',
    },
  });
  const [
    watchMapping,
    watchRddidRetrieve,
    originalDataSetId,
    watchSource,
    watchProfileId,
    watchRddidValue,
    watchRddidField,
  ] = form.watch([
    'mapping',
    'rddidRetrieve',
    'originalDataSetId',
    'source',
    'profileId',
    'rddidValue',
    'rddidField',
  ]);

  const { data: projectData } = useLoaderData();

  const { isValid } = form.formState;

  const dataSetVariantTwinMap: DataSetMap = useMemo(() => {
    return variantTwins.reduce((dsVtMap, vt) => {
      if (vt.dataSet?.id) {
        const vts = dsVtMap[vt.dataSet.id]?.variantTwins || [];

        dsVtMap[vt.dataSet.id] = {
          dsId: vt.dataSet.id,
          dsName: vt.dataSet.name,
          variantTwins: [...vts, { name: vt.name, id: vt.id }],
        };
      }
      return dsVtMap;
    }, {});
  }, [variantTwins]);

  async function handleCancel() {
    navigate('../jobs/relink');
  }

  const handleBack = () => setStep((currentStep) => currentStep - 1);

  const { handleTestConnection } = useTestConnection({ profileId: watchProfileId });

  function handleCreateWithPossibleConnection(
    formValues: VariantTwinRelinkFormValues,
    onSuccessCallback
  ) {
    const { jdbcUrl, username, password, schema, table, whereClause } =
      formValues as JDBCFormValues;

    if (watchSource === Source.JDBC) {
      handleTestConnection({
        formValues: {
          jdbcUrl,
          username,
          password,
          schema,
          table,
          whereClause,
        },
        callback: () => handleCreate(formValues, onSuccessCallback),
      });
    } else {
      handleCreate(formValues, onSuccessCallback);
    }
  }

  function handleCreate(formValues: VariantTwinRelinkFormValues, onSuccessCallback) {
    const { name, description, tags, dataSetId, ...inputOptions } = formValues;

    const variantTwinInputConfig =
      inputOptions.source === Source.CSV
        ? formatCSVReturnValues(inputOptions)
        : { input: createDataForConnectors(inputOptions) };

    createVariantTwin(
      {
        name,
        description,
        tags,
        dataSetId,
        type: approaches.Pseudonymized,
        projectId: projectId as string,
        ...(dataSetId ? {} : variantTwinInputConfig),
      },
      {
        onSuccess(newVariantTwin: VariantTwin) {
          onSuccessCallback(newVariantTwin);
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  }

  const addRelinkingDetails = useCallback(
    (relinkVT: VariantTwin, originalVT: VariantTwin) => {
      updateRelinkingDetails(
        {
          dataSetId: relinkVT.dataSet?.id as string,
          relinkInfo: {
            mappedByField: 'row_rddid',
            variantTwin: originalVT,
          },
        },
        {
          onSuccess: () => {
            navigate(`../job/${relinkVT.id}/pseudonymized/analyze/schema`);
            addNotification({
              message: `${intl.formatMessage(messages.createSuccessMessage)}.`,
              type: NotificationTypes.SUCCESS,
            });
          },
          onError: withFormattedApiError(({ errorMessage }) => {
            addNotification({
              message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
              type: NotificationTypes.ERROR,
            });
          }),
        }
      );
    },
    [updateRelinkingDetails, navigate, addNotification, intl]
  );

  const goToStep2OrSubmit = () => {
    form.trigger();
    if (!isValid) return;

    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      const formValues = form.getValues();

      handleCreateWithPossibleConnection(formValues, (relinkVariantTwin: VariantTwin) => {
        if (watchMapping === 'rddid') {
          findOriginalVariantTwin({
            ...(watchRddidRetrieve
              ? {
                  preIngestedLookup: {
                    dataSetId: relinkVariantTwin.dataSet?.id as string,
                    fieldName: watchRddidField as string,
                  },
                }
              : {}),
            ...(!watchRddidRetrieve ? { rddIdLookUp: watchRddidValue } : {}),
          })
            .then((response) => {
              addRelinkingDetails(relinkVariantTwin, response.data);
            })
            .catch((err) => {
              addNotification({
                message: `${err.message}.`,
                type: NotificationTypes.ERROR,
              });
            });
        } else if (watchMapping === 'variantTwin') {
          addRelinkingDetails(
            relinkVariantTwin,
            variantTwins.filter((vt) => vt.id === formValues.originalVariantTwinId)[0]
          );
        }
      });
    }
  };

  const selectedDataSetVariantTwins = useMemo(
    () => (originalDataSetId ? dataSetVariantTwinMap[originalDataSetId].variantTwins : []),
    [originalDataSetId, dataSetVariantTwinMap]
  );

  const originalDataSets = useMemo(() => {
    return (
      Object.values(dataSetVariantTwinMap).map((o) => ({
        label: o.dsName,
        value: o.dsId,
        disabled: false,
      })) || [{ label: 'No Data Sets Available', value: '0', disabled: true }]
    );
  }, [dataSetVariantTwinMap]);

  const originalVariantTwins = useMemo(() => {
    return selectedDataSetVariantTwins.length
      ? selectedDataSetVariantTwins.map((vt) => ({
          label: vt.name,
          value: vt.id,
          disabled: false,
        }))
      : [
          {
            label: 'No Variant Twins Available',
            value: '0',
            disabled: true,
          },
        ];
  }, [selectedDataSetVariantTwins]);

  return (
    <PageCard>
      <CardHeader
        title={intl.formatMessage(messages.title)}
        description={intl.formatMessage(messages[`step${step}Description`])}
      >
        <Button variant="ghost" onClick={handleCancel}>
          <FormattedMessage {...messages.cancel} />
        </Button>
        {step > 1 && (
          <Button variant="outlined" onClick={handleBack}>
            <FormattedMessage {...messages.back} />
          </Button>
        )}
        <Button onClick={goToStep2OrSubmit} disabled={!isValid || isLoading} isLoading={isLoading}>
          <FormattedMessage {...messages[step < 2 ? 'next' : 'create']} />
        </Button>
      </CardHeader>
      <div className="h-full flex flex-row flex-wrap gap-12">
        {/* Left Column */}
        <div className="w-1/2 flex-grow flex flex-col gap-8">
          <FormWrapper form={form}>
            <div className={step !== 1 ? 'hidden' : ''}>
              <section>
                <H3>
                  <FormattedMessage {...messages.information} />
                </H3>
                <div className="flex flex-col gap-4 my-4">
                  <FormInput
                    name="name"
                    id="name"
                    label={intl.formatMessage(messages.jobName)}
                    rules={{
                      required: intl.formatMessage(messages.requiredNameError),
                    }}
                    maxLength={MAX_INPUT_NAME_LENGTH}
                    required
                  />
                  <FormTextarea
                    maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
                    name="description"
                    id="description"
                    label={intl.formatMessage(messages.jobDescription)}
                  />
                  <FormMetaDataSelector
                    name="tags"
                    type={MetaDataCategory.Tag}
                    placeholder={intl.formatMessage(messages.tagsLabel)}
                    isMulti
                  />
                </div>
              </section>
              <ConnectorsWrapper
                sourceTitle={messages.inputDataset}
                sourceSelectLabel={messages.sourceType}
                excludedSourceOptions={[Source.URL]}
                sourceOptionsProps={{
                  [Source.JDBC]: { includeWhereClause: true },
                }}
                allowIngestion
              />
            </div>
            {step === 2 && (
              <Step2Form
                watchRddidRetrieve={watchRddidRetrieve}
                watchMapping={watchMapping}
                form={form}
                intl={intl}
                disableVTSelect={!originalDataSetId}
                originalDataSets={originalDataSets}
                originalVariantTwins={originalVariantTwins}
              />
            )}
          </FormWrapper>
        </div>
        {/* Right Column */}
        <div className="w-96 h-full px-10 lg:border-l-2">
          <AboutProject project={projectData} />
        </div>
      </div>
    </PageCard>
  );
}

const Step2Form = ({
  watchRddidRetrieve,
  watchMapping,
  form,
  originalDataSets,
  intl,
  originalVariantTwins,
  disableVTSelect,
}: {
  watchRddidRetrieve: string | undefined;
  watchMapping: string;
  form: UseFormReturn<VariantTwinRelinkFormValues>;
  intl: IntlShape;
  originalVariantTwins: SelectOptionProps[];
  originalDataSets: SelectOptionProps[];
  disableVTSelect: boolean;
}) => {
  return (
    <section>
      <H3>
        <FormattedMessage {...messages.configureMapping} />
      </H3>
      <div className="flex flex-col gap-4 my-4">
        <div className="flex">
          <div className="flex-1">
            <FormRadio
              value="rddid"
              id="rddid"
              name="mapping"
              label={<FormattedMessage {...messages.rddidLookup} />}
            />
            {watchMapping === 'rddid' && (
              <div>
                {/* <FormSwitch
                  labelProps={{ className: 'p-4' }}
                  label={intl.formatMessage(messages.rddidRetrieve)}
                  name="rddidRetrieve"
                  defaultChecked={false}
                /> */}
                {watchRddidRetrieve ? (
                  <FormInput
                    name="rddidField"
                    id="rddidField"
                    label={intl.formatMessage(messages.rddidField)}
                    rules={{
                      required: intl.formatMessage(messages.requiredRddidFieldError),
                    }}
                    maxLength={MAX_INPUT_NAME_LENGTH}
                    required
                  />
                ) : (
                  <FormInput
                    name="rddidValue"
                    id="rddidValue"
                    label={intl.formatMessage(messages.rddidValue)}
                    rules={{
                      required: intl.formatMessage(messages.requiredRddidValueError),
                    }}
                    maxLength={MAX_INPUT_NAME_LENGTH}
                    required
                  />
                )}
              </div>
            )}
          </div>
          <div className="flex-1">
            <FormRadio
              value="variantTwin"
              id="variantTwin"
              name="mapping"
              label={<FormattedMessage {...messages.selectVT} />}
            />
            {watchMapping === 'variantTwin' && (
              <div>
                <FormSelect
                  label={intl.formatMessage(messages.originalDS)}
                  containerProps={{ className: 'm-4 h-12' }}
                  rules={{ required: intl.formatMessage(messages.requiredOriginalDataSetIdError) }}
                  name="originalDataSetId"
                  onChange={(dsId) => {
                    form.setValue('originalDataSetId', dsId);
                    form.setValue('originalVariantTwinId', undefined);
                  }}
                  options={originalDataSets}
                  required
                />
                <FormSelect
                  label={intl.formatMessage(messages.originalVT)}
                  containerProps={{ className: 'm-4 h-12' }}
                  rules={{
                    required: intl.formatMessage(messages.requiredOriginalVariantTwinIdError),
                  }}
                  name="originalVariantTwinId"
                  options={originalVariantTwins}
                  required
                  disabled={disableVTSelect}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
