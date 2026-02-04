import { FormProvider, useForm } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import { useNavigate } from 'react-router';
import { MetaDataCategory } from 'api-gen/api';

import Button from 'components/Button/Button';
import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import FormSwitch from 'components/form/FormSwitch';
import FormTextarea from 'components/form/FormTextarea';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';

import { StepOneValues } from './form';
import { useUniqueNameValidator } from './hooks';
import { useNext, useStepOneValues } from './wizard';
import { messages } from './messages';

export default function StepOne() {
  const intl = useIntl();
  const uniqueNameValidator = useUniqueNameValidator();
  const stepOneValues = useStepOneValues();
  const form = useForm<StepOneValues>({
    mode: 'onBlur',
    defaultValues: stepOneValues,
  });
  const {
    formState: { isValid },
    handleSubmit,
  } = form;
  const navigate = useNavigate();
  const next = useNext();

  return (
    <FormProvider {...form}>
      <CardHeader
        title={
          <div>
            <h1>
              <FormattedMessage {...messages.title} />
            </h1>
            <span>
              <FormattedMessage {...messages.stepOneSubtitle} />
            </span>
          </div>
        }
      >
        <Button variant="outlined" onClick={() => navigate('..')}>
          <FormattedMessage {...messages.cancel} />
        </Button>
        <Button disabled={!isValid} onClick={handleSubmit(next)}>
          <FormattedMessage {...messages.next} />
        </Button>
      </CardHeader>
      <div className="w-1/2 flex flex-col gap-3">
        <FormInput
          name="name"
          label={intl.formatMessage(messages.ruleName)}
          rules={{
            required: intl.formatMessage(messages.nameRequired),
            maxLength: {
              value: 255,
              message: intl.formatMessage(messages.maxNameError),
            },
            validate: {
              unique: uniqueNameValidator,
            },
          }}
          maxLength={MAX_INPUT_NAME_LENGTH}
        />
        <FormTextarea name="description" placeholder={intl.formatMessage(messages.description)} />
        <FormMetaDataSelector
          isMulti
          type={MetaDataCategory.Jurisdiction}
          name="jurisdictions"
          placeholder={intl.formatMessage(messages.jurisdictions)}
        />
        <FormMetaDataSelector
          isMulti
          type={MetaDataCategory.UseCase}
          name="useCases"
          placeholder={intl.formatMessage(messages.useCases)}
        />
        <FormMetaDataSelector
          isMulti
          type={MetaDataCategory.FieldType}
          name="fieldTypeTags"
          placeholder={intl.formatMessage(messages.fieldTypes)}
        />
        <div className="py-2">
          <FormSwitch name="enabled" label={intl.formatMessage(messages.enabled)} />
        </div>
      </div>
    </FormProvider>
  );
}
