// Not all routes need to use the route.tsx convention. For simple routes (no children) we can use a simplified convention.
import { UsageReport } from 'components/AuditList/UsageReport';
import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';

export const handle = { getCrumb: () => <FormattedMessage {...messages.usageReport} /> };

export default function UsageReportRoute() {
  return <UsageReport />;
}
