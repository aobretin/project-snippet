import FormInput from 'components/form/FormInput';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import FormColorPicker from 'components/form/FormColorPicker';

const TRIGGER_VALIDATION_CATEGORIES_MINIMUM = [
  'categories.0.minimumValue',
  'categories.1.minimumValue',
  'categories.2.minimumValue',
];

const TRIGGER_VALIDATION_CATEGORIES_CUMULATIVE = [
  'categories.0.cumulativeThreshold',
  'categories.1.cumulativeThreshold',
  'categories.2.cumulativeThreshold',
];

export default function RiskScoreCategories() {
  const { control } = useFormContext();
  const { fields } = useFieldArray({ control, name: 'categories' });

  return (
    <div className="flex flex-col w-[70%]">
      <span className="text-main font-bold mb-5 block">
        <FormattedMessage {...messages.fieldTypeRiskFactorCategoriesHeader} />
      </span>
      <div>
        {fields.map((row, i) => (
          <RiskScoreCategory key={row.id} position={i} />
        ))}
      </div>
    </div>
  );
}

function RiskScoreCategory({ position }: { position: number }) {
  const intl = useIntl();
  return (
    <div className="flex gap-3 mb-4">
      <FormInput
        name={`categories.${position}.name`}
        label={intl.formatMessage(messages.categoryName)}
      />

      <FormColorPicker
        name={`categories.${position}.color`}
        label={intl.formatMessage(messages.categoryColor)}
      />

      <FormInput
        name={`categories.${position}.minimumValue`}
        label={intl.formatMessage(messages.categoryMinimumValue)}
        triggerValidationFor={TRIGGER_VALIDATION_CATEGORIES_MINIMUM}
        type="number"
      />

      <FormInput
        name={`categories.${position}.cumulativeThreshold`}
        label={intl.formatMessage(messages.cumulativeThresholdValue)}
        triggerValidationFor={TRIGGER_VALIDATION_CATEGORIES_CUMULATIVE}
        type="number"
      />
    </div>
  );
}
