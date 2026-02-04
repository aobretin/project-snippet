import { messages } from './messages';
import { useFilterForm } from 'hooks/useFilterForm';
import FormWrapper from 'components/form/FormWrapper';
import { useIntl } from 'react-intl';
import Filter from 'components/Filter/Filter';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import { useMetaData } from 'hooks/metaData/useMetaData';
import { useRouteLoaderData } from 'react-router';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { SelectOption } from 'components/Select/Select';
import { messages as rootMessages } from '../messages';

export interface TagsFiltersProps {
  onSubmit: (values: FilterFormValues) => void;
}

export interface FilterFormValues {
  category: SelectOption[];
}

const defaultValues: FilterFormValues = {
  category: [],
};

export default function Filters({ onSubmit }: TagsFiltersProps) {
  const intl = useIntl();
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { createMetaDataLabels } = useMetaData();

  const { isOpen, isActive, handleOpen, handleCancel, handleClear, handleSubmit, form } =
    useFilterForm<FilterFormValues>({
      defaultValues,
      onSubmit,
    });

  const clearFilter = () => {
    handleClear(defaultValues);
  };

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
        <FormPickerDropdown
          placeholder={intl.formatMessage(messages.categoryLabel)}
          name="category"
          options={createMetaDataLabels(rootMessages, intl, featureFlags.enableSdsOnly as boolean)}
          isMulti
          disableCreate
        />
      </FormWrapper>
    </Filter>
  );
}
