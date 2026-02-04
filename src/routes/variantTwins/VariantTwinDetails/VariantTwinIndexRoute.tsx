import { Navigate } from 'react-router';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

export default function VariantTwinIndexRoute() {
  const { isSimulate } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);

  return <Navigate to={isSimulate ? 'configure' : 'analyze'} replace />;
}
