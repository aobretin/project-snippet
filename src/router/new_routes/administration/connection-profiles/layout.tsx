import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.connectionProfiles} />,
  getBreadcrumbPath: () => '/administration/connection-profiles',
};

export default function ConnectionProfilesLayout() {
  return <Outlet />;
}
