import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import CreateVariantTwin from 'routes/variantTwins/VariantTwinCreate/CreateVariantTwin';
export { clientLoader } from './create-job-route';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.createVariantTwin} />,
};

export default function CreateJobRoute() {
  return <CreateVariantTwin />;
}
