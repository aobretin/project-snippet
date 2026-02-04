import { useIntl } from 'react-intl';
import { UseFormReturn } from 'react-hook-form';

import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import FormSwitch from 'components/form/FormSwitch';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';

import { MetaDataCategory } from 'api-gen/api';
import { MAX_INPUT_NAME_LENGTH, MAX_INPUT_DESCRIPTION_LENGTH } from 'lib/constants';
import { AddEditTagAssignmentRulesFormType } from 'models/tagAssignmentRules';

import { messages } from './messages';

export default function AddEditTagAssignmentRulesForm({
  form,
}: {
  form: UseFormReturn<AddEditTagAssignmentRulesFormType>;
}) {
  const intl = useIntl();

  return (
    <div className="max-w-[600px]">
      <FormWrapper form={form}>
        <FormInput
          label={intl.formatMessage(messages.tagNameLabel)}
          name="name"
          required
          maxLength={MAX_INPUT_NAME_LENGTH}
        />
        <FormTextarea
          label={intl.formatMessage(messages.descriptionLabel)}
          name="description"
          maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
        />
        <FormMetaDataSelector
          placeholder={intl.formatMessage(messages.fieldTypeTagsLabel)}
          name="fieldTags"
          type={MetaDataCategory.FieldType}
          isMulti
          required
        />
        <FormMetaDataSelector
          placeholder={intl.formatMessage(messages.fieldTypeNamesLabel)}
          name="fieldNames"
          type={MetaDataCategory.FieldName}
          isMulti
          required
        />
        <FormSwitch name="enabled" label={intl.formatMessage(messages.enabledLabel)} />
      </FormWrapper>
    </div>
  );
}
