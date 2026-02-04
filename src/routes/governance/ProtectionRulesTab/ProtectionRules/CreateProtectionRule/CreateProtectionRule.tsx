import StepOne from './StepOne';
import StepTwo from './StepTwo';
import PageCard from 'components/layout/PageCard';
import { useParams } from 'react-router';
import { Steps, WizardProvider, useStep } from './wizard';

export default function CreateProtectionRule() {
  const { protectionRuleSetId } = useParams();

  if (typeof protectionRuleSetId !== 'string') {
    throw new Error('invalid protection rule set id');
  }

  return (
    <WizardProvider protectionRuleSetId={protectionRuleSetId} protectionRuleId={''}>
      <PageCard>
        <Step />
      </PageCard>
    </WizardProvider>
  );
}

function Step() {
  const step = useStep();

  switch (step) {
    case Steps.One:
      return <StepOne />;
    case Steps.Two:
      return <StepTwo />;
  }
}
