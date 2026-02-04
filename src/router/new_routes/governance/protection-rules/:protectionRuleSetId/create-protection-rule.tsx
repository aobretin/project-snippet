import { FormattedMessage } from 'react-intl';
import { createProtectionRuleLoader } from 'router/loaders/createProtectionRuleLoader';
import { messages } from 'router/messages';
import createProtectionRuleAction from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/action';
import CreateProtectionRule from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/CreateProtectionRule';

export const clientLoader = createProtectionRuleLoader;

export const clientAction = createProtectionRuleAction;

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.createRule} />,
};

export default function CreateProtectionRuleRoute() {
  return <CreateProtectionRule />;
}
