import { UseFormReturn } from 'react-hook-form';
import { useIntl } from 'react-intl';

import FormInput from 'components/form/FormInput';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import { MAX_INPUT_NAME_LENGTH, MAX_INPUT_DESCRIPTION_LENGTH } from 'lib/constants';
import { ClassificationProfileSetFormCreate } from 'models/classificationProfileSet';

import { messages } from './messages';

export default function CreateEditClassificationProfileSetForm({
  form,
}: {
  form: UseFormReturn<ClassificationProfileSetFormCreate>;
}) {
  const intl = useIntl();

  return (
    <div className="max-w-[900px]">
      <FormWrapper form={form}>
        <FormInput
          label={intl.formatMessage(messages.classificationProfileSetNameLabel)}
          name="name"
          maxLength={MAX_INPUT_NAME_LENGTH}
          required
        />
        <FormTextarea
          label={intl.formatMessage(messages.descriptionLabel)}
          name="description"
          maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
        />
      </FormWrapper>
    </div>
  );
}
