import { useParams } from 'react-router';

import ProtectionRuleDetails from './ProtectionRuleDetails';
import { WizardProvider } from '../CreateProtectionRule/wizard';

export default function ProtectionRuleDetailsWrapper() {
  const { protectionRuleSetId, protectionRuleId } = useParams();
  return (
    <WizardProvider
      protectionRuleSetId={protectionRuleSetId as string}
      protectionRuleId={protectionRuleId as string}
    >
      <ProtectionRuleDetails />
    </WizardProvider>
  );
}
