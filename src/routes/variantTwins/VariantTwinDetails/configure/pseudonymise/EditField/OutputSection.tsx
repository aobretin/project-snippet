import Body2 from 'components/Text/Body2';
import H2 from 'components/Text/H2';
import FormInput from 'components/form/FormInput';
import FormSwitch from 'components/form/FormSwitch';
import {
  EditFieldFormValues,
  capitalize,
  generateHex,
  getCorrectField,
  getCurrentConfig,
  mergeTransformation,
  toApiConfig,
} from './helpers';
import H3 from 'components/Text/H3';
import { useFormContext } from 'react-hook-form';
import { messages } from './messages';
import { FormattedMessage, useIntl } from 'react-intl';
import { usePreviewTransformationOutput } from 'query/variantTwins/mutations';
import Input from 'components/Input/Input';
import {
  ActionMeta,
  ErrorResult,
  InputSourceType,
  LinkedTransformation,
  SuccessResult,
  Transformation,
} from 'api-gen/api';
import { DebouncedFunc } from 'lodash';
import debounce from 'lodash.debounce';
import { getFieldType, getLogicalType, isLogicalType } from 'lib/variantTwins';
import { useEffect, useRef, useState } from 'react';
import { PseudonymizedVariantTwin, TRANSFORMATION_TYPES } from 'models/variantTwins';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { CogIcon } from '@heroicons/react/20/solid';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import Radio from 'components/Radio/Radio';
import { RiskScoreChip } from 'components/RiskScoreChip';
import { mapRiskScoresToTransformations } from '../Configure';
import { useRouteLoaderData } from 'react-router';
import { VARIANT_TWIN_DETAILS_RISK_SCORE } from 'router/ids';
import { VariantTwinRiskScoreLoaderReturnType } from 'router/loaders/variantTwins';

type OutputSectionProps = {
  outputType: string;
  variantTwin: PseudonymizedVariantTwin;
  transformation: Transformation;
  currentAction?: ActionMeta;
};

enum PreviewTypes {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

const DEBOUNCE_TIME = 500;

export default function OutputSection({
  transformation,
  outputType,
  variantTwin,
  currentAction,
}: OutputSectionProps) {
  const intl = useIntl();
  const riskScoreDetails = useRouteLoaderData(
    VARIANT_TWIN_DETAILS_RISK_SCORE
  ) as VariantTwinRiskScoreLoaderReturnType;

  const { watch, setValue, getValues } = useFormContext();
  const [pseudonymizeOutputFieldName, protectionRuleId] = watch([
    'pseudonymizeOutputFieldName',
    'protectionRuleId',
  ]);
  const fieldName = transformation.inputField.name;
  const fieldSource = transformation.inputField.source;

  const relinkInfo = variantTwin.dataSet?.variantTwinRelinkSource;
  const currentSchemaFields =
    fieldSource === InputSourceType.InputData
      ? variantTwin.dataSet?.schema?.fields
      : relinkInfo?.variantTwin.dataSet?.schema?.fields;

  const currentSchemaField = getCorrectField(fieldName, currentSchemaFields);
  const fieldType = currentSchemaField['type'];

  const currentSchemaFieldType = isLogicalType(fieldType)
    ? getLogicalType(fieldType)
    : getFieldType(fieldType);

  const isBooleanFieldType = getFieldType(fieldType)?.includes('Boolean');

  const handleTestPreviewDebounce = useRef<DebouncedFunc<(x: unknown) => never>>();

  const [outputValue, setOutputValue] = useState<string>(NO_VALUE_PLACEHOLDER);

  const {
    mutate: callPreviewTransformationOutput,
    isPending: previewTransformationsOutputLoading,
  } = usePreviewTransformationOutput();

  const handleTestPreview = (e) => {
    const testInput = e.target.value;

    if (!testInput.length) {
      setOutputValue(NO_VALUE_PLACEHOLDER);
      return;
    }

    const currentValues = getValues();
    const cleanConfig = toApiConfig(currentValues.config, currentAction);

    const finalValues = { ...currentValues, config: cleanConfig } as EditFieldFormValues;

    const currentTransformation = getCurrentConfig(
      variantTwin.config,
      transformation.transformationId as string
    );
    const newTransformation = mergeTransformation(finalValues, currentTransformation);

    const getFieldNameParam = () => {
      if (currentSchemaFieldType?.includes('Boolean')) {
        return testInput === 'true';
      } else if (currentSchemaFieldType?.includes('String')) {
        return testInput;
      } else {
        return parseFloat(testInput);
      }
    };

    callPreviewTransformationOutput(
      {
        variantTwinId: variantTwin.id,
        transformation:
          newTransformation.type === TRANSFORMATION_TYPES.LINKED_TRANSFORMATION
            ? (newTransformation as LinkedTransformation).parent
            : (newTransformation as Transformation),
        record: {
          [fieldName]: getFieldNameParam(),
        },
      },
      {
        onSuccess: (data) => {
          const previewResultType = data.type;

          if (previewResultType === PreviewTypes.SUCCESS) {
            const successResultValues = Object.values((data as SuccessResult).record);

            setOutputValue(successResultValues[0].toString());
          } else {
            const errorResult = (data as ErrorResult).error;
            setOutputValue(`${errorResult.errorMessage}. ${errorResult.errorDetails}.`);
          }
        },
        onError: () => {
          setOutputValue(intl.formatMessage(messages.networkErrorPreviewOutput));
        },
      }
    );
  };

  handleTestPreviewDebounce.current = debounce(handleTestPreview, DEBOUNCE_TIME);

  useEffect(() => {
    const currentDebounce = handleTestPreviewDebounce.current;
    return () => currentDebounce?.cancel();
  }, []);

  const renderCorrectTestInput = () => {
    return isBooleanFieldType ? (
      <div>
        <Radio
          id="testInput"
          disabled={!protectionRuleId}
          name="testInput"
          onChange={handleTestPreviewDebounce.current}
          value="true"
          label={intl.formatMessage(messages.true)}
          containerClassName="pl-0"
        />
        <Radio
          id="testInput"
          disabled={!protectionRuleId}
          name="testInput"
          onChange={handleTestPreviewDebounce.current}
          value="false"
          label={intl.formatMessage(messages.false)}
          containerClassName="pl-0"
        />
      </div>
    ) : (
      <Input
        disabled={!protectionRuleId}
        name="testInput"
        onChange={handleTestPreviewDebounce.current}
        label={intl.formatMessage(messages.inputTestPreviewLabel)}
      />
    );
  };

  const riskScoresByTransformationId = mapRiskScoresToTransformations(
    [transformation],
    riskScoreDetails?.calculation.transformationScores || []
  );

  return (
    <>
      <H2>
        <FormattedMessage {...messages.outputTitle} />
      </H2>
      <FormInput name="outputFieldName" label={intl.formatMessage(messages.outputFieldLabel)} />
      <section className="flex flex-row gap-2">
        <FormSwitch
          name="pseudonymizeOutputFieldName"
          checked={pseudonymizeOutputFieldName}
          onChange={(e) => {
            const currentValue = e.target.value === 'true';
            const nextValue = !currentValue;

            if (nextValue) {
              setValue('outputFieldName', generateHex());
            } else {
              setValue('outputFieldName', fieldName);
            }
          }}
        />
        <label className=" mt-[-2px]" htmlFor="pseudonymizeOutputField">
          <FormattedMessage {...messages.pseudonymisedTitle} />
        </label>
      </section>
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.outputDataTypeTitle} />
        </Body2>
        {capitalize(outputType)}
      </section>
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.riskScoreTitle} />
        </Body2>
        <div>
          <RiskScoreChip
            category={riskScoresByTransformationId.get(transformation.transformationId as string)}
          />
        </div>
      </section>
      <section className="border-t flex flex-col gap-4 pt-4">
        <H2>
          <FormattedMessage {...messages.testPreviewTitle} />
        </H2>
        {renderCorrectTestInput()}
        <H3>
          <FormattedMessage {...messages.outputTitle} />
        </H3>
        {previewTransformationsOutputLoading ? (
          <CogIcon strokeWidth={2} className="animate-spin h-5 w-5" />
        ) : (
          <TruncatedText text={outputValue} />
        )}
      </section>
    </>
  );
}
