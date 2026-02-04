import { loadConnectionProfiles } from 'router/loaders/connectionProfiles';
import ConnectionProfiles from 'routes/administration/connectionProfiles/ConnectionProfiles';

export const clientLoader = loadConnectionProfiles;

export default function ConnectionProfilesRoute() {
  return <ConnectionProfiles />;
}
