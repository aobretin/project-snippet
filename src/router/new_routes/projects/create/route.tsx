import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import CreateProject from 'routes/projects/CreateProject/CreateProject';

export const handle = { getCrumb: () => <FormattedMessage {...messages.createProject} /> };

export default function CreateProjectRoute() {
  return <CreateProject />;
}
