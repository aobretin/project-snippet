import { useForm } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import { useLoaderData, useNavigate, useParams, useRouteLoaderData } from 'react-router';
import { MetaDataCategory, VariantTwin, VariantTwinApproach } from 'api-gen/api';

import Button from 'components/Button/Button';
import { Approaches, Approach, approaches } from 'components/Connectors/Approach';
import ConnectorsWrapper from 'components/Connectors/ConnectorsWrapper';
import useTestConnection from 'components/Connectors/JDBC/useTestConnection';
import FormInput from 'components/form/FormInput';
import FormMetaDataSelector, { mapOptionsForMetaData } from 'components/form/FormMetaDataSelector';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import H3 from 'components/Text/H3';
import { createDataForConnectors, formatCSVReturnValues } from 'lib/connectors';
import { MAX_INPUT_NAME_LENGTH, MAX_INPUT_DESCRIPTION_LENGTH } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { ConnectorsFormInputValues, JDBCFormValues, Source } from 'models/connectors';
import { NotificationTypes } from 'models/notifications';
import { MetaDataDropdownOptions } from 'models/metaData';
import { withFormattedApiError } from 'query/api';
import { useCreateVariantTwin, useUpdateVariantTwin } from 'query/variantTwins/mutations';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { VariantTwinLoaderReturnType } from 'router/loaders/variantTwins';

import { AboutProject } from './AboutProject';
import { messages } from './messages';

export type Profile = 'speed' | 'accuracy' | 'file';

export type BasicFormValues = {
  name: string;
  description?: string;
  tags: MetaDataDropdownOptions[];
  approach: Approaches;
  source: Source;
  dataSetId?: string;
  profileId?: string;
};

type VariantTwinCreateFormValues = BasicFormValues & ConnectorsFormInputValues;

export default function CreateVariantTwin() {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const { dataSetId: urlDataSetId, projectId } = useParams();

  const { data: variantTwin } = (useRouteLoaderData(VARIANT_TWIN_DETAILS) ??
    {}) as VariantTwinLoaderReturnType;
  const navigate = useNavigate();
  const { mutate: startCreating, isPending: isCreateLoading } = useCreateVariantTwin();
  const { mutate: startUpdate, isPending: isUpdateLoading } = useUpdateVariantTwin();

  const { data = variantTwin.project } = useLoaderData() ?? {};

  const isLoading = isCreateLoading || isUpdateLoading;
  const isEdit = !!variantTwin;

  const form = useForm<VariantTwinCreateFormValues>({
    mode: 'onChange',
    shouldUnregister: true,
  });

  const [watchSource, watchApproach, watchProfileId] = form.watch([
    'source',
    'approach',
    'profileId',
  ]);
  const { isValid } = form.formState;

  const { handleTestConnection } = useTestConnection({ profileId: watchProfileId });

  function handleCreateWithPossibleConnection(formValues: VariantTwinCreateFormValues) {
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
        callback: () => handleCreate(formValues),
      });
    } else {
      handleCreate(formValues);
    }
  }

  function handleUpdate(formValues: VariantTwinCreateFormValues) {
    startUpdate(
      {
        id: variantTwin?.id as string,
        name: formValues.name,
        description: formValues.description,
        tags: formValues.tags,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'variant-twin-edit-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate('..');
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkErrorEdit)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  }

  function handleCreate(formValues: VariantTwinCreateFormValues) {
    const { name, description, tags, approach, dataSetId, ...inputOptions } = formValues;

    const variantTwinInputConfig =
      inputOptions.source === Source.CSV
        ? formatCSVReturnValues(inputOptions)
        : { input: createDataForConnectors(inputOptions) };

    startCreating(
      {
        name,
        description,
        tags,
        dataSetId,
        type: approach as VariantTwinApproach,
        projectId: data.id as string,
        ...(approach === approaches.Simulate || !!dataSetId ? {} : variantTwinInputConfig),
      },
      {
        onSuccess(newVariantTwin: VariantTwin) {
          navigate(`../job/${newVariantTwin.id}/${newVariantTwin.type.toLowerCase()}`);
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

  async function handleCancel() {
    navigate(isEdit ? '..' : '../');
  }

  return (
    <PageCard>
      <CardHeader
        title={intl.formatMessage(messages[isEdit ? 'titleEdit' : 'title'])}
        description={isEdit ? undefined : intl.formatMessage(messages.description)}
      >
        <Button variant="outlined" onClick={handleCancel}>
          <FormattedMessage {...messages.cancel} />
        </Button>
        <Button
          onClick={form.handleSubmit(isEdit ? handleUpdate : handleCreateWithPossibleConnection)}
          disabled={isLoading || !isValid}
          isLoading={isLoading}
        >
          <FormattedMessage {...messages[isEdit ? 'save' : 'create']} />
        </Button>
      </CardHeader>
      <div className="h-full flex flex-row flex-wrap gap-12">
        {/* Left Column */}
        <div className="w-1/2 flex-grow flex flex-col gap-8">
          <FormWrapper form={form}>
            <section>
              <H3>
                <FormattedMessage {...messages.information} />
              </H3>
              <div className="flex flex-col gap-4 my-4">
                <FormInput
                  name="name"
                  id="name"
                  defaultValue={variantTwin?.name}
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
                  defaultValue={variantTwin?.description}
                  label={intl.formatMessage(messages.jobDescription)}
                />
                <FormMetaDataSelector
                  name="tags"
                  type={MetaDataCategory.Tag}
                  placeholder={intl.formatMessage(messages.tagsLabel)}
                  defaultValue={variantTwin?.tags ? mapOptionsForMetaData(variantTwin.tags) : []}
                  isMulti
                />
              </div>
            </section>
            {!isEdit && (
              <>
                <section>
                  <H3>
                    <FormattedMessage {...messages.chooseApproach} />
                  </H3>
                  <div className="w-full flex flex-row flex-wrap gap-4 pt-4 justify-between">
                    <Approach approach={approaches.Synthetic} />
                    <Approach approach={approaches.Pseudonymized} />
                    <Approach approach={approaches.Simulate} />
                    {/* <Approach approach={approaches.Sanitize} disabled /> */}
                    {/* <Approach approach={approaches.Guide} disabled /> */}
                  </div>
                </section>
                {watchApproach !== approaches.Simulate && (
                  <ConnectorsWrapper
                    sourceTitle={messages.inputDataset}
                    sourceSelectLabel={messages.sourceType}
                    sourceDefaultValue={urlDataSetId ? Source.DATASETS : undefined}
                    excludedSourceOptions={[Source.URL]}
                    sourceOptionsProps={{
                      [Source.DATASETS]: { dataSetId: urlDataSetId, projectId },
                      [Source.JDBC]: { includeWhereClause: true },
                    }}
                    allowIngestion
                  />
                )}
              </>
            )}
          </FormWrapper>
        </div>

        {/* Right Column */}
        <div className="w-96 h-full px-10 lg:border-l-2">
          <AboutProject project={data} />
        </div>
      </div>
    </PageCard>
  );
}
