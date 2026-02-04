import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.detectionProfiles} />,
  getBreadcrumbPath: () => '/governance/detection-profiles',
};

export default function DetectionProfilesLayout() {
  return <Outlet />;
}
