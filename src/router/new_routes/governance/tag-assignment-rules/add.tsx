import { FormattedMessage } from 'react-intl';
import { Outlet } from 'react-router';
import { messages } from 'router/messages';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.addGeneralText} />,
};

export default function AddTagAssignmentRulesRoute() {
  return <Outlet />;
}
