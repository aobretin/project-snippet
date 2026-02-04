import { Navigate, useRouteLoaderData } from 'react-router';

import { DETECTION_PROFILES, PROTECTION_RULES } from 'lib/constants';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { ROOT_LOADER } from 'router/ids';

export default function GovernanceIndex() {
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const destination = featureFlags.enableStructuredProcessing
    ? PROTECTION_RULES
    : DETECTION_PROFILES;

  return <Navigate to={destination} replace />;
}
