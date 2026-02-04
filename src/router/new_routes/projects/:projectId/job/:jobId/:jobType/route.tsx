import { variantTwinRiskScoreLoader } from 'router/loaders/variantTwins';
import VariantTwinDetails from 'routes/variantTwins/VariantTwinDetails/VariantTwinDetails';

export const clientLoader = variantTwinRiskScoreLoader;

export default function VariantTwinDetailsRoute() {
  return <VariantTwinDetails />;
}
