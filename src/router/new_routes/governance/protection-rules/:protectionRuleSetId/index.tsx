import { FormattedMessage } from 'react-intl';
import { protectionRuleSetLoader } from 'router/loaders/protectionRuleSet';
import { messages } from 'router/messages';
import ProtectionRuleSetDetails from 'routes/governance/ProtectionRulesTab/ProtectionRuleSetDetails/ProtectionRuleSetDetails';

export const clientLoader = protectionRuleSetLoader;

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.details} />,
};

export default function ProtectionRuleSetDetailsIndex() {
  return <ProtectionRuleSetDetails />;
}
