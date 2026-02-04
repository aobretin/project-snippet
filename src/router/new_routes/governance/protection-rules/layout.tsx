import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.protectionRules} />,
  getBreadcrumbPath: () => '/governance/protection-rules',
};

export default function ProtectionRulesLayout() {
  return <Outlet />;
}
