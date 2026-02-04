import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import { connectionProfileAction } from 'routes/administration/connectionProfiles/actions';
import EditConnectionProfile from 'routes/administration/connectionProfiles/EditConnectionProfile';

export const clientAction = connectionProfileAction;

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.createConnectionProfile} />,
};

export default function CreateConnectionProfileRoute() {
  return <EditConnectionProfile />;
}
