import { useCallback, useState } from 'react';
import StepOne from './StepOne';
import {
  LinkedTransformation,
  Project,
  ReversedVariantTwinCellsResponse,
  Transformation,
  VariantTwin,
} from 'api-gen/api';
import StepTwo from './StepTwo';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import {
  PseudonymizedVariantTwinWithCorrectTranformations,
  TRANSFORMATION_TYPES,
} from 'models/variantTwins';

export enum Step {
  First,
}

interface RecordRow {
  pseudonym: string;
  field: string;
  type: string;
  value: string;
}

export interface ReverseVariantTwinFormattedReponse {
  originalVariantTwin: VariantTwin;
  originalProject: Project;
  rows: RecordRow[];
}

export interface ReverseFieldNameRows {
  pseudonym: string;
  field: string;
  originalVariantTwin?: VariantTwin;
  originalProject?: Project;
}

export interface ReverseFieldNamesResponse {
  fieldNames: string[];
  variantTwins: VariantTwin[];
}

export default function ReversePseudonym() {
  const [step, setStep] = useState<Step>(Step.First);
  const [isReversingFieldNames, setIsReversingFieldNames] = useState<boolean>(false);
  const [originalDataFields, setOriginalDataFields] =
    useState<ReverseVariantTwinFormattedReponse>();
  const [fieldNameFields, setFieldNameFields] = useState<ReverseFieldNameRows[]>([]);

  const outputFieldsNext = useCallback(
    (responseWithPseudonyms: ReversedVariantTwinCellsResponse) => {
      const extractRows = responseWithPseudonyms.valueRecords.map((record) => ({
        pseudonym: record.pseudonym,
        field: record.value.name,
        type: record.value.type,
        value: record.value.value,
      })) as unknown as RecordRow[];

      setOriginalDataFields({
        originalVariantTwin: responseWithPseudonyms.variantTwin,
        originalProject: responseWithPseudonyms.variantTwin.project,
        rows: extractRows,
      });
    },
    []
  );

  const reverseFieldNamesNext = useCallback(
    (reverseFieldNameResponse: ReverseFieldNamesResponse) => {
      const formattedFieldNames = reverseFieldNameResponse.fieldNames.reduce(
        (fieldsSoFar: ReverseFieldNameRows[], fieldName: string) => {
          const matchedVariantTwinsWithTransformations =
            reverseFieldNameResponse.variantTwins.filter((vt) => {
              const config = vt.config as PseudonymizedVariantTwinWithCorrectTranformations;

              return config.transformations.some((transformation) => {
                const outputFieldName =
                  transformation.type === TRANSFORMATION_TYPES.LINKED_TRANSFORMATION
                    ? (transformation as LinkedTransformation).outputFieldName
                    : (transformation as Transformation).outputField.name;

                return outputFieldName === fieldName;
              });
            });

          if (!matchedVariantTwinsWithTransformations.length) {
            return [
              ...fieldsSoFar,
              {
                pseudonym: fieldName,
                field: NO_VALUE_PLACEHOLDER,
              } as ReverseFieldNameRows,
            ];
          }

          return [
            ...fieldsSoFar,
            ...matchedVariantTwinsWithTransformations.map((vt) => {
              const config = vt.config as PseudonymizedVariantTwinWithCorrectTranformations;
              const matchedTransformation = config.transformations.find((transformation) => {
                const outputFieldName =
                  transformation.type === TRANSFORMATION_TYPES.LINKED_TRANSFORMATION
                    ? (transformation as LinkedTransformation).outputFieldName
                    : (transformation as Transformation).outputField.name;

                return outputFieldName === fieldName;
              });

              return {
                pseudonym: fieldName,
                field: matchedTransformation?.inputField.name,
                originalVariantTwin: vt,
                originalProject: vt.project,
              };
            }),
          ] as ReverseFieldNameRows[];
        },
        [] as ReverseFieldNameRows[]
      );

      setFieldNameFields(formattedFieldNames);
    },
    []
  );

  const handleNext = useCallback(
    (responseWithPseudonyms: ReversedVariantTwinCellsResponse | ReverseFieldNamesResponse) => {
      isReversingFieldNames
        ? reverseFieldNamesNext(responseWithPseudonyms as ReverseFieldNamesResponse)
        : outputFieldsNext(responseWithPseudonyms as ReversedVariantTwinCellsResponse);

      setStep(step + 1);
    },
    [isReversingFieldNames, outputFieldsNext, reverseFieldNamesNext, step]
  );

  const handlePrev = useCallback(() => {
    setStep(step - 1);
  }, [step]);

  const renderStep = () => {
    if (step === Step.First) {
      return (
        <StepOne
          isReversingFieldNames={isReversingFieldNames}
          setIsReversingFieldNames={setIsReversingFieldNames}
          onNext={handleNext}
        />
      );
    }

    return (
      <StepTwo
        onPrev={handlePrev}
        originalDataFields={originalDataFields as ReverseVariantTwinFormattedReponse}
        fieldNameFields={fieldNameFields}
        isReversingFieldNames={isReversingFieldNames}
      />
    );
  };

  return renderStep();
}
