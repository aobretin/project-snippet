import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import InputSection from './InputSection';
import ProtectionRuleSection from './ProtectionRuleSection';
import OutputSection from './OutputSection';
import { useNavigate, useParams, useRouteLoaderData } from 'react-router';
import { EDIT_TRANSFORMATION, ROOT_LOADER } from 'router/ids';
import {
  ActionMeta,
  InputSourceType,
  LinkedTransformation,
  ProtectionRule,
  PseudonymizedVariantTwinConfig,
  Schema,
  Transformation,
  VariantTwinConfig,
} from 'api-gen/api';
import LinkFieldSection from './LinkFieldSection';
import { FormProvider, useForm } from 'react-hook-form';
import { loadConfigureFieldDataReturnType } from 'router/loaders/configurePseudonymizedField';
import { toApiConfig, getDefaultValues } from './helpers';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import { useSaveField } from './hooks';
import { useMemo } from 'react';
import {
  PseudonymizedTransformation,
  PseudonymizedVariantTwin,
  TRANSFORMATION_TYPES,
} from 'models/variantTwins';

export default function EditField() {
  const { variantTwin, transformation, rules } = useRouteLoaderData(
    EDIT_TRANSFORMATION
  ) as loadConfigureFieldDataReturnType;
  const { actions: actionsResponse } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const actions = actionsResponse.data || [];

  if (!isValidConfig(variantTwin.config)) {
    console.error('Invalid configuration');
    throw new Error('Invalid configuration');
  }

  return (
    <FieldConfiguration
      key={window.location.pathname}
      actions={actions}
      variantTwin={variantTwin as PseudonymizedVariantTwin}
      transformation={transformation}
      rules={rules}
    />
  );
}

type FieldConfigurationProps = {
  actions: ActionMeta[];
  variantTwin: PseudonymizedVariantTwin;
  transformation: PseudonymizedTransformation;
  rules: ProtectionRule[];
};

function FieldConfiguration({
  actions,
  variantTwin,
  transformation: pseudonymizedTransformation,
  rules,
}: FieldConfigurationProps) {
  const intl = useIntl();
  const { projectId, jobId, jobType } = useParams();
  const navigate = useNavigate();
  const transformation = useMemo(
    () =>
      pseudonymizedTransformation.type === TRANSFORMATION_TYPES.LINKED_TRANSFORMATION
        ? (pseudonymizedTransformation as LinkedTransformation).parent
        : (pseudonymizedTransformation as Transformation),
    [pseudonymizedTransformation]
  );

  const defaultValues = useMemo(() => {
    const originalAction = actions.find((a) => a.id === transformation.id);

    return getDefaultValues(pseudonymizedTransformation, originalAction);
  }, [actions, pseudonymizedTransformation, transformation.id]);

  const form = useForm({ defaultValues });
  const [actionId, isFieldLinked, fieldSource, inputField] = form.watch([
    'actionId',
    'linkField',
    'fieldSource',
    'inputField',
  ]);
  const {
    formState: { isValid },
  } = form;

  const currentAction = actions.find((a) => a.id === actionId);
  const relinkInfo = variantTwin.dataSet?.variantTwinRelinkSource;
  const currentSchema =
    fieldSource === InputSourceType.InputData
      ? variantTwin.dataSet?.schema
      : relinkInfo?.variantTwin.dataSet?.schema;

  const currentFieldType = currentSchema?.fields?.find((f) => f['name'] === inputField)?.[
    'type'
  ] as Schema;

  const saveField = useSaveField((errors) => {
    errors.forEach((e) => {
      Object.entries(e).forEach(([fieldName, errorMessage], _, arr) => {
        // Special case: "validation" key is the only error. For now, just throw it.
        if (arr.length === 1 && fieldName === 'validation')
          throw new Error('general validation error');
        // For regex edge case: error for "validation" key can be ignored
        if (fieldName === 'validation') return;
        form.setError(`config.${fieldName}`, { type: 'custom', message: errorMessage });
      });
    });
  });

  const handleSave = (values) => {
    // Handle special case: Convert InputFieldList configurations to the correct format
    const cleanConfig = toApiConfig(values.config, currentAction);
    saveField({ ...values, config: cleanConfig }, variantTwin.config);
  };

  return (
    <PageCard>
      <FormProvider {...form}>
        <CardHeader title={intl.formatMessage(messages.title)}>
          <Button
            variant="outlined"
            onMouseDown={() => navigate(`/projects/${projectId}/job/${jobId}/${jobType}/configure`)}
          >
            <FormattedMessage {...messages.cancel} />
          </Button>
          <Button onMouseDown={form.handleSubmit(handleSave)} disabled={!isValid}>
            <FormattedMessage {...messages.save} />
          </Button>
        </CardHeader>
        <div className="flex flex-row">
          <div className="w-[242px] flex flex-col gap-6 px-6 flex-shrink-0">
            <InputSection variantTwin={variantTwin} />
          </div>
          {isFieldLinked && currentSchema && (
            <div className="w-[218px] flex flex-col gap-6 px-6 flex-shrink-0">
              <LinkFieldSection variantTwin={variantTwin} rules={rules} schema={currentFieldType} />
            </div>
          )}
          <div className="flex-grow flex flex-col gap-6 px-6">
            <ProtectionRuleSection variantTwin={variantTwin} rules={rules} actions={actions} />
          </div>
          <div className="w-[242px] flex flex-col gap-6 px-6 flex-shrink-0">
            <OutputSection
              currentAction={currentAction}
              variantTwin={variantTwin}
              transformation={transformation}
              outputType={currentAction?.outputType || 'unknown'}
            />
          </div>
        </div>
      </FormProvider>
    </PageCard>
  );
}

function isValidConfig(config: VariantTwinConfig): config is PseudonymizedVariantTwinConfig {
  return config.type === 'PSEUDONYMIZED';
}
