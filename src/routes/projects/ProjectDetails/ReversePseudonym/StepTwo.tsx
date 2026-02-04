import { ReverseFieldNameRows, ReverseVariantTwinFormattedReponse } from './ReversePseudonym';
import FieldNames from './FieldNames';
import OutputFields from './OutputFields';

interface StepTwoProps {
  onPrev: () => void;
  originalDataFields: ReverseVariantTwinFormattedReponse;
  isReversingFieldNames: boolean;
  fieldNameFields: ReverseFieldNameRows[];
}

export default function StepTwo({
  onPrev,
  originalDataFields,
  isReversingFieldNames,
  fieldNameFields,
}: StepTwoProps) {
  return isReversingFieldNames ? (
    <FieldNames onPrev={onPrev} fieldNameFields={fieldNameFields} />
  ) : (
    <OutputFields onPrev={onPrev} originalDataFields={originalDataFields} />
  );
}
