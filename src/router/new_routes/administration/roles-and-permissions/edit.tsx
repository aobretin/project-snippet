import { Outlet } from 'react-router';
import rolesLoader from 'router/loaders/roles';
import { customName } from 'router/utils';

export const clientLoader = rolesLoader;

export const handle = {
  getCrumb: customName,
};

export default function EditRoleRoute() {
  return <Outlet />;
}
