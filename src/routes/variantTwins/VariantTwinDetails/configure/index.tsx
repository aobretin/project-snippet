import { useMatches, useParams } from 'react-router';
import SynthesizeConfigure from './synthesize/Configure';
import PseudonymiseConfigure from './pseudonymise/Configure';
import SimulateConfigure from './simulate/Configure';
import { VariantTwinApproach } from 'api-gen/api';
import { PREVIEW_OUTPUT } from 'lib/constants';

export default function Configure() {
  const { jobType } = useParams();
  const matches = useMatches();
  const isPreview = matches[matches.length - 1].pathname.endsWith(PREVIEW_OUTPUT);

  const renderCorrectConfig = () => {
    switch (jobType?.toLocaleUpperCase()) {
      case VariantTwinApproach.Synthetic:
        return <SynthesizeConfigure />;
      case VariantTwinApproach.Pseudonymized:
        return <PseudonymiseConfigure isPreview={isPreview} />;
      case VariantTwinApproach.Simulate:
        return <SimulateConfigure />;
      default:
        return <div>Configuration missing</div>;
    }
  };

  return renderCorrectConfig();
}
