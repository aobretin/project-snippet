import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import CreateProject from 'routes/projects/CreateProject/CreateProject';

export function handle() {
  return { getCrumb: () => <FormattedMessage {...messages.editProject} /> };
}

export default function EditProjectIndex() {
  return <CreateProject />;
}
