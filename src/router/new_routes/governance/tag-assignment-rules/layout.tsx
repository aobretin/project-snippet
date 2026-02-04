import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import AddEditTagAssignmentRules from 'routes/governance/TagAssignmentRules/AddEditTagAssignmentRules/AddEditTagAssignmentRules';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.tagAssignmentRules} />,
  previousParent: 'tag-assignment-rules',
};

export default function AddTagAssignmentLayout() {
  return <AddEditTagAssignmentRules />;
}
