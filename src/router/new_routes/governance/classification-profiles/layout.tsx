import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.classificationProfiles} />,
  getBreadcrumbPath: () => '/governance/classification-profiles',
};

export default function ClassificationProfilesLayout() {
  return <Outlet />;
}
