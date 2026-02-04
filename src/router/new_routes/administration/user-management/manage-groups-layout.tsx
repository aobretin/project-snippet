import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.userManagement} />,
  previousParent: 'user-management',
};

export default function UserManagementLayout() {
  return <Outlet />;
}
