import { FormattedMessage } from 'react-intl';
import { useNavigate } from 'react-router';
import { FormProvider, useForm } from 'react-hook-form';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';

import Configuration from './Configuration';
import { usePrevious, useStepTwoValues, useSubmitCreate } from './wizard';
import { StepTwoValues } from './form';
import { messages } from './messages';
export default function StepTwo() {
  const navigate = useNavigate();
  const submit = useSubmitCreate();
  const back = usePrevious();
  const stepTwoValues = useStepTwoValues();

  const form = useForm<StepTwoValues>({
    mode: 'onBlur',
    defaultValues: stepTwoValues,
  });
  const {
    getValues,
    handleSubmit,
    formState: { isValid },
  } = form;

  return (
    <div className="flex flex-col gap-3">
      <FormProvider {...form}>
        <CardHeader
          title={
            <div>
              <h1>
                <FormattedMessage {...messages.title} />
              </h1>
              <span>
                <FormattedMessage {...messages.stepTwoSubtitle} />
              </span>
            </div>
          }
        >
          <Button onClick={() => back(getValues())} variant="ghost">
            <FormattedMessage {...messages.back} />
          </Button>
          <Button variant="outlined" onClick={() => navigate('..')}>
            <FormattedMessage {...messages.cancel} />
          </Button>
          <Button onClick={handleSubmit(submit)} disabled={!isValid}>
            <FormattedMessage {...messages.save} />
          </Button>
        </CardHeader>
        <Configuration form={form} />
      </FormProvider>
    </div>
  );
}
