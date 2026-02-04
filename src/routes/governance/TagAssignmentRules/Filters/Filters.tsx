import { messages } from './messages';
import { MetaDataCategory } from 'api-gen/api';
import { YES_NO_ALL_ENUM, useFilterForm } from 'hooks/useFilterForm';
import FormWrapper from 'components/form/FormWrapper';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import { useIntl } from 'react-intl';
import Filter from 'components/Filter/Filter';
import FormSelect from 'components/form/FormSelect';
import { SelectOption } from 'components/Select/Select';

export interface TagAssignmentFiltersProps {
  onSubmit: (values: FilterFormValues) => void;
}

export interface FilterFormValues {
  fieldTags: SelectOption[];
  fieldNames: SelectOption[];
  enabled: YES_NO_ALL_ENUM;
}

const defaultValues: FilterFormValues = {
  fieldTags: [],
  fieldNames: [],
  enabled: YES_NO_ALL_ENUM.ALL,
};

export default function Filters({ onSubmit }: TagAssignmentFiltersProps) {
  const intl = useIntl();

  const { isOpen, isActive, handleOpen, handleCancel, handleClear, handleSubmit, form } =
    useFilterForm<FilterFormValues>({
      defaultValues,
      onSubmit,
    });

  const clearFilter = () => {
    handleClear(defaultValues);
  };

  const yesNoOptions = [
    {
      label: intl.formatMessage(messages.allOption),
      value: YES_NO_ALL_ENUM.ALL,
    },
    {
      label: intl.formatMessage(messages.yesOption),
      value: YES_NO_ALL_ENUM.YES,
    },
    {
      label: intl.formatMessage(messages.noOption),
      value: YES_NO_ALL_ENUM.NO,
    },
  ];

  return (
    <Filter
      handleOpen={handleOpen}
      open={isOpen}
      active={isActive}
      onSubmit={handleSubmit}
      onClear={clearFilter}
      onCancel={handleCancel}
    >
      <FormWrapper form={form}>
        <div className="flex gap-4">
          <div className="flex-1 w-1">
            <FormMetaDataSelector
              placeholder={intl.formatMessage(messages.fieldTagsLabel)}
              name="fieldTags"
              type={MetaDataCategory.FieldType}
              isMulti
              required
            />
          </div>
          <div className="flex-1 w-1">
            <FormMetaDataSelector
              placeholder={intl.formatMessage(messages.fieldNamesLabel)}
              name="fieldNames"
              type={MetaDataCategory.FieldName}
              isMulti
              required
            />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 w-1">
            <FormSelect
              name="enabled"
              label={intl.formatMessage(messages.enabledLabel)}
              options={yesNoOptions as SelectOption[]}
            />
          </div>
          <div className="flex-1 w-1" />
        </div>
      </FormWrapper>
    </Filter>
  );
}
