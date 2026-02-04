import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import Audit from 'routes/audit/Audit';

export const handle = { getCrumb: () => <FormattedMessage {...messages.audit} /> };

export default function AuditRoute() {
  return <Audit />;
}
