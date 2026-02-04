import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import ManageGroups from 'routes/administration/UserManagement/ManageGroups/ManageGroups';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.manageGroups} />,
};

export default function ManageGroupsRoute() {
  return <ManageGroups />;
}
