import { FormattedMessage } from 'react-intl';
import { loadConnectionProfile } from 'router/loaders/connectionProfiles';
import { messages } from 'router/messages';
import { connectionProfileAction } from 'routes/administration/connectionProfiles/actions/profile';
import EditConnectionProfile from 'routes/administration/connectionProfiles/EditConnectionProfile';

export const clientLoader = loadConnectionProfile;
export const clientAction = connectionProfileAction;

export const handle = { getCrumb: () => <FormattedMessage {...messages.edit} /> };

export default function EditConnectionProfileRoute() {
  return <EditConnectionProfile />;
}
