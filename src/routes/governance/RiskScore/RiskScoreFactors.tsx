import { FormattedMessage, MessageDescriptor, useIntl } from 'react-intl';
import { messages } from './messages';
import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import { FieldTypeFactor, FieldTypeRiskFactor, MetaDataCategory } from 'api-gen/api';
import { useFormContext } from 'react-hook-form';

const FIELD_TYPE_RISK_FACTOR_ORDER = [
  FieldTypeFactor.Direct,
  FieldTypeFactor.Indirect,
  FieldTypeFactor.Quasi,
  FieldTypeFactor.Categorical,
];

export default function RiskScoreFactors() {
  const intl = useIntl();
  const { register, watch } = useFormContext();

  const riskScoreValues = watch();

  const fieldTypeRiskFactors = Object.fromEntries(
    riskScoreValues.fieldTypeRiskFactors.map((field, index) => [field.name, { field, index }])
  );

  const renderProtectionRiskFactor = (parentKey: string, metaDataSelector?: JSX.Element) => (
    <div className="flex items-center mb-4 gap-3">
      <div className="w-[20%] flex flex-col">
        <span className="font-bold text-[14px]">
          <FormattedMessage {...messages[parentKey]} />
        </span>
        {messages[`${parentKey}SubTitle`] && (
          <span className="text-primary-gray-200 font-medium italic text-[12px]">
            <FormattedMessage {...messages[`${parentKey}SubTitle`]} />
          </span>
        )}
      </div>
      <div className="flex gap-3 width-[50%]">
        <FormInput
          name={`${parentKey}.pseudonymized`}
          label={intl.formatMessage(messages.pseudonymizationProtectionRiskFactor)}
          type="number"
        />
        <FormInput
          name={`${parentKey}.transformed`}
          label={intl.formatMessage(messages.dataTransformationProtectionRiskFactor)}
          type="number"
        />
        <FormInput
          name={`${parentKey}.clearText`}
          label={intl.formatMessage(messages.clearTextProtectionRiskFactor)}
          type="number"
        />
      </div>
      <div className="w-[30%]">{metaDataSelector}</div>
    </div>
  );

  function renderFieldRiskFactor(
    row: FieldTypeRiskFactor,
    index: number,
    riskLabel: MessageDescriptor,
    riskLabelMetaData: MessageDescriptor,
    renderExtraContent?: (field: FieldTypeRiskFactor, index: number) => React.ReactNode
  ) {
    return (
      <div className="flex gap-2 mb-4" key={row.name}>
        <input {...register(`fieldTypeRiskFactors[${index}].name`)} type="hidden" />

        <FormInput
          labelProps={{ className: 'capitalize' }}
          name={`fieldTypeRiskFactors[${index}].identifierValue`}
          label={intl.formatMessage(riskLabel, { name: row.name?.toLowerCase() })}
          type="number"
        />

        <FormMetaDataSelector
          name={`fieldTypeRiskFactors[${index}].identifiersFieldTags`}
          placeholder={intl.formatMessage(riskLabelMetaData, { name: row.name?.toLowerCase() })}
          type={MetaDataCategory.FieldType}
          isMulti
        />

        {renderExtraContent?.(row, index)}
      </div>
    );
  }

  const renderFieldTypeRiskFactor = () => (
    <div className="mt-10">
      <span className="text-main font-bold mb-5 block">
        <FormattedMessage {...messages.fieldTypeRiskFactorHeader} />
      </span>
      <div className="flex flex-col max-w-[50%]">
        {FIELD_TYPE_RISK_FACTOR_ORDER.map((fieldName) => {
          const { field, index } = fieldTypeRiskFactors[fieldName];

          return renderFieldRiskFactor(
            field,
            index,
            field.name === FieldTypeFactor.Categorical
              ? messages.fieldTypeInputCategoricalLabel
              : messages.fieldTypeInputLabel,
            field.name === FieldTypeFactor.Categorical
              ? messages.fieldTypeTagsCategoricalLabel
              : messages.fieldTypeTagsLabel
          );
        })}
      </div>
    </div>
  );

  return (
    <div>
      <span className="text-main font-bold mb-5 block">
        <FormattedMessage {...messages.riskFactorsTitle} />
      </span>
      {renderProtectionRiskFactor('coreProtectionFactors')}
      {renderProtectionRiskFactor(
        'lowCardinalityFactors',
        <FormMetaDataSelector
          name="lowCardinalityFieldTags"
          placeholder={intl.formatMessage(messages.fieldTypeTagsLabel, { name: 'low cardinality' })}
          type={MetaDataCategory.FieldType}
          isMulti
        />
      )}
      {renderProtectionRiskFactor('pseudonymizedFieldBonus')}
      {renderFieldTypeRiskFactor()}
    </div>
  );
}
