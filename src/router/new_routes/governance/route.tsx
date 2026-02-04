import { CanGovernOutlet } from 'components/AuthorizedOutlet';
import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';

export function handle() {
  return { getCrumb: () => <FormattedMessage {...messages.governance} /> };
}

export default function GovernanceRoute() {
  return <CanGovernOutlet />;
}
