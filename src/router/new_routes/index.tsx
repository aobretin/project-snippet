import { Navigate, useRouteLoaderData } from 'react-router';

import { PROJECTS, GOVERNANCE_DETECTION_PROFILES } from 'lib/constants';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

export default function RootIndex() {
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const destination = featureFlags.enableStructuredProcessing
    ? PROJECTS
    : GOVERNANCE_DETECTION_PROFILES;

  return <Navigate to={destination} replace />;
}
