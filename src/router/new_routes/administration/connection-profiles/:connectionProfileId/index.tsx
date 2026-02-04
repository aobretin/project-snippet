import { loadConnectionProfile } from 'router/loaders/connectionProfiles';
import { connectionProfileCredentialsAction } from 'routes/administration/connectionProfiles/actions';
import ConnectionProfileDetails from 'routes/administration/connectionProfiles/ConnectionProfileDetails';

export const clientLoader = loadConnectionProfile;
export const clientAction = connectionProfileCredentialsAction;

export default function ConnectionProfileDetailsIndex() {
  return <ConnectionProfileDetails />;
}
