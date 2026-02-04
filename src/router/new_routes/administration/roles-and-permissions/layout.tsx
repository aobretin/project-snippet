import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import AddEditRole from 'routes/administration/RolesAndPermissions/AddEditRole/AddEditRole';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.rolesAndPermissions} />,
  previousParent: 'roles-and-permissions',
};

export default function RolesAndPermissionsLayout() {
  return <AddEditRole />;
}
