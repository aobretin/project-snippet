import { detectionProfileByIdLoader } from 'router/loaders/detectionGroups';
import { customName } from 'router/utils';
import ViewDetectionProfileDetails from 'routes/governance/DetectionProfilesTab/ViewDetectionProfileDetails/ViewDetectionProfileDetails';

export const clientLoader = detectionProfileByIdLoader;

export const handle = {
  getCrumb: customName,
};

export default function ViewDetectionProfileDetailsRoute() {
  return <ViewDetectionProfileDetails />;
}
