import { UseFormReturn } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { ConnectionProfileType, MetaDataCategory } from 'api-gen/api';

import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import { useGroups } from 'hooks/system/useGroups';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';

import { messages } from './messages';

export type Option = { key: string; value: string; label: string };

export type ConnectionProfileFormValues = {
  name: string;
  description: string;
  accessGroups: Array<Option>;
  tags: Array<Option>;
  type: Option;
};

const profileTypes = [
  ConnectionProfileType.Amazon,
  ConnectionProfileType.AzureBlobStorage,
  ConnectionProfileType.AzureDataLake,
  ConnectionProfileType.Cassandra,
  ConnectionProfileType.Gcp,
  ConnectionProfileType.Jdbc,
];

function useToOption() {
  const intl = useIntl();
  return (type: ConnectionProfileType) => ({
    key: type,
    label: intl.formatMessage(messages[type]),
    value: type,
  });
}

type EditConnectionProfileFormProps = {
  isEdit?: boolean;
  form: UseFormReturn<ConnectionProfileFormValues>;
};

export default function EditConnectionProfileForm({
  isEdit,
  form,
}: EditConnectionProfileFormProps) {
  const intl = useIntl();
  const groups = useGroups();
  const toOption = useToOption();

  return (
    <div className="max-w-[900px]">
      <FormWrapper form={form}>
        <FormInput
          name="name"
          label={intl.formatMessage(messages.connectionName)}
          required
          rules={{ required: intl.formatMessage(messages.nameRequired) }}
          maxLength={MAX_INPUT_NAME_LENGTH}
        />
        <FormTextarea
          name="description"
          label={intl.formatMessage(messages.description)}
          maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
        />
        <FormPickerDropdown
          placeholder={intl.formatMessage(messages.groups)}
          name="accessGroups"
          options={groups}
          rules={{
            validate: {
              mustHaveOne: (value) =>
                (Array.isArray(value) && value.length > 0) ||
                intl.formatMessage(messages.groupRequired),
            },
          }}
          isMulti
          required
          disableCreate
        />
        <FormMetaDataSelector
          placeholder={intl.formatMessage(messages.tagsLabel)}
          name="tags"
          type={MetaDataCategory.Tag}
          isMulti
        />
        <FormPickerDropdown
          disabled={isEdit}
          placeholder={intl.formatMessage(messages.sourceType)}
          name="type"
          options={profileTypes.map(toOption)}
          required
          disableCreate
        />
      </FormWrapper>
    </div>
  );
}
