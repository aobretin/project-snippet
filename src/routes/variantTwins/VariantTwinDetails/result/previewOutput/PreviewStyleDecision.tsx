import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import PreviewOutput from './PreviewOutput';
import PreviewOutputSimulate from './PreviewOutputSimulate';

export default function PreviewStyleDecision() {
  const { isSimulate } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);

  return isSimulate ? <PreviewOutputSimulate /> : <PreviewOutput />;
}
