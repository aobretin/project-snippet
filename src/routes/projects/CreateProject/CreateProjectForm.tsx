import { UseFormReturn } from 'react-hook-form';
import { useIntl } from 'react-intl';

import { MetaDataCategory } from 'api-gen/api';
import FormDatepicker from 'components/form/FormDatepicker';
import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import { useGroups } from 'hooks/system/useGroups';
import { MAX_INPUT_NAME_LENGTH, MAX_INPUT_DESCRIPTION_LENGTH } from 'lib/constants';
import { ProjectFormCreate } from 'models/project';

import { messages } from './messages';

export default function CreateProjectForm({
  form,
  isEdit,
}: {
  form: UseFormReturn<ProjectFormCreate>;
  isEdit: boolean;
}) {
  const groups = useGroups();
  const intl = useIntl();

  return (
    <div className="max-w-[900px]">
      <FormWrapper form={form}>
        <FormInput
          label={intl.formatMessage(messages.projectNameLabel)}
          name="name"
          required
          maxLength={MAX_INPUT_NAME_LENGTH}
        />
        <FormTextarea
          label={intl.formatMessage(messages.descriptionLabel)}
          name="description"
          maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
        />

        <div className="flex gap-4">
          <div className="flex-1 w-1">
            <FormPickerDropdown
              placeholder={intl.formatMessage(messages.groupsLabel)}
              name="accessGroups"
              options={groups}
              disabled={isEdit}
              isMulti
              required
              disableCreate
            />
          </div>
          <div className="flex-1 w-1">
            <FormInput label={intl.formatMessage(messages.ownerLabel)} name="owner" />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 w-1">
            <FormMetaDataSelector
              placeholder={intl.formatMessage(messages.dataControllerLabel)}
              name="dataController"
              type={MetaDataCategory.DataController}
            />
          </div>
          <div className="flex-1 w-1">
            <FormMetaDataSelector
              placeholder={intl.formatMessage(messages.recipientsLabel)}
              name="recipients"
              type={MetaDataCategory.Recipient}
              isMulti
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 w-1">
            <FormMetaDataSelector
              placeholder={intl.formatMessage(messages.jurisdictionLabel)}
              name="jurisdictions"
              type={MetaDataCategory.Jurisdiction}
              isMulti
            />
          </div>
          <div className="flex-1 w-1">
            <FormMetaDataSelector
              placeholder={intl.formatMessage(messages.useCaseLabel)}
              name="useCases"
              type={MetaDataCategory.UseCase}
              isMulti
            />
          </div>
        </div>

        <FormMetaDataSelector
          placeholder={intl.formatMessage(messages.tagsLabel)}
          name="tags"
          type={MetaDataCategory.Tag}
          isMulti
        />

        <FormDatepicker name="startDate" label={intl.formatMessage(messages.startDateLabel)} />
      </FormWrapper>
    </div>
  );
}
