import { messages } from './messages';
import { YES_NO_ALL_ENUM, useFilterForm } from 'hooks/useFilterForm';
import FormWrapper from 'components/form/FormWrapper';
import { IntlShape, useIntl } from 'react-intl';
import Filter from 'components/Filter/Filter';
import FormSelect from 'components/form/FormSelect';
import { SelectOption } from 'components/Select/Select';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import { useGroups } from 'hooks/system/useGroups';
import { ConnectionProfileType } from 'api-gen/api';

function translateOptions(intl: IntlShape): SelectOption[] {
  return [
    { label: intl.formatMessage(messages.s3), value: ConnectionProfileType.Amazon },
    { label: intl.formatMessage(messages.blob), value: ConnectionProfileType.AzureBlobStorage },
    {
      label: intl.formatMessage(messages.datalake),
      value: ConnectionProfileType.AzureDataLake,
    },
    { label: intl.formatMessage(messages.cassandra), value: ConnectionProfileType.Cassandra },
    { label: intl.formatMessage(messages.gcp), value: ConnectionProfileType.Gcp },
    { label: intl.formatMessage(messages.jdbc), value: ConnectionProfileType.Jdbc },
  ];
}

export interface TagAssignmentFiltersProps {
  onSubmit: (values: FilterFormValues) => void;
}

export interface FilterFormValues {
  groups: SelectOption[];
  type?: SelectOption;
  enabled: YES_NO_ALL_ENUM;
}

const defaultValues: FilterFormValues = {
  groups: [],
  type: undefined,
  enabled: YES_NO_ALL_ENUM.ALL,
};

export default function Filters({ onSubmit }: TagAssignmentFiltersProps) {
  const intl = useIntl();
  const groups = useGroups();

  const { isOpen, isActive, handleOpen, handleCancel, handleClear, handleSubmit, form } =
    useFilterForm<FilterFormValues>({
      defaultValues,
      onSubmit,
    });

  const clearFilter = () => {
    handleClear(defaultValues);
  };

  const yesNoOptions: SelectOption[] = [
    {
      label: intl.formatMessage(messages.all),
      value: YES_NO_ALL_ENUM.ALL,
    },
    {
      label: intl.formatMessage(messages.yes),
      value: YES_NO_ALL_ENUM.YES,
    },
    {
      label: intl.formatMessage(messages.no),
      value: YES_NO_ALL_ENUM.NO,
    },
  ];

  const connectionTypeOptions = translateOptions(intl);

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
        <div className="flex flex-col gap-4">
          <div>
            <FormPickerDropdown
              placeholder={intl.formatMessage(messages.groups)}
              name="groups"
              options={groups}
              isMulti
              disableCreate
            />
          </div>
          <div>
            <FormPickerDropdown
              placeholder={intl.formatMessage(messages.type)}
              name="type"
              options={connectionTypeOptions}
              disableCreate
            />
          </div>
          <div>
            <FormSelect
              name="enabled"
              label={intl.formatMessage(messages.enabled)}
              options={yesNoOptions}
            />
          </div>
        </div>
      </FormWrapper>
    </Filter>
  );
}
