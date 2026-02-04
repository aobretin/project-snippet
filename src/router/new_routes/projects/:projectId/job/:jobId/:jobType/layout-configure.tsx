import { Outlet } from 'react-router';
import { variantTwinLoader } from 'router/loaders/variantTwins';
import { customName } from 'router/utils';

export const handle = {
  getCrumb: customName,
};

export const clientLoader = variantTwinLoader;

export default function ConfigurationLayout() {
  return <Outlet />;
}
