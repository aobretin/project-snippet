import { protectionRuleLoader } from 'router/loaders/protectionRuleLoader';
import { customName } from 'router/utils';
import updateProtectionRuleAction from 'routes/governance/ProtectionRulesTab/ProtectionRules/ProtectionRuleDetails/action';
import ProtectionRuleDetailsWrapper from 'routes/governance/ProtectionRulesTab/ProtectionRules/ProtectionRuleDetails/ProtectionRuleDetailsWrapper';

export const clientLoader = protectionRuleLoader;
export const clientAction = updateProtectionRuleAction;

export const handle = {
  getCrumb: customName,
};

export default function ProtectionRuleDetailsRoute() {
  return <ProtectionRuleDetailsWrapper />;
}
