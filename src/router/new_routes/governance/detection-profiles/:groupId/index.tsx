import { FormattedMessage } from 'react-intl';
import { detectionGroupLoader } from 'router/loaders/detectionGroups';
import { messages } from 'router/messages';
import ViewDetectionProfileGroup from 'routes/governance/DetectionProfilesTab/ViewDetectionProfileGroup/ViewDetectionProfileGroup';

export const clientLoader = detectionGroupLoader;

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.details} />,
};

export default function ViewDetectionProfileGroupRoute() {
  return <ViewDetectionProfileGroup />;
}
