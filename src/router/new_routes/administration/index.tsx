import { Navigate, useRouteLoaderData } from 'react-router';

import { CONNECTION_PROFILES, ROLES_AND_PERMISSIONS } from 'lib/constants';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { ROOT_LOADER } from 'router/ids';

export default function AdministrationIndex() {
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const destination = featureFlags.enableStructuredProcessing
    ? CONNECTION_PROFILES
    : ROLES_AND_PERMISSIONS;

  return <Navigate to={destination} replace />;
}
