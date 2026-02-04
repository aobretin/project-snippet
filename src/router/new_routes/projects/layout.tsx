import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = { getCrumb: () => <FormattedMessage {...messages.projects} /> };

export default function ProjectsLayout() {
  return <Outlet />;
}
