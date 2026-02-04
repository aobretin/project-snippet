import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export default function EditProjectLayout() {
  return <Outlet />;
}

export const handle = { getCrumb: () => <FormattedMessage {...messages.editProject} /> };
