import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import ClassificationProfileSetDetails from 'routes/governance/ClassificationProfilesTab/ClassificationProfileSetDetails/ClassificationProfileSetDetails';
import { classificationProfileSetLoader } from 'router/loaders/classificationProfileSet';

export const clientLoader = classificationProfileSetLoader;

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.details} />,
};

export default function ClassificationProfileSetDetailsIndex() {
  return <ClassificationProfileSetDetails />;
}
