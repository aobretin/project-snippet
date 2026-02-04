import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.job} />,
  isDisabled: true,
};

export default function JobLayout() {
  return <Outlet />;
}
