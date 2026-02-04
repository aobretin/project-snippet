import { protectionPolicyLoader } from 'router/loaders/protectionPolicy';
import ProtectionPolicies from 'routes/governance/ProtectionPolicies/ProtectionPolicies';

export const clientLoader = protectionPolicyLoader;

export default function ProtectionPoliciesRoute() {
  return <ProtectionPolicies />;
}
