import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = { getCrumb: () => <FormattedMessage {...messages.administration} /> };

export default function AdministrationRoute() {
  return <Outlet />;
}
