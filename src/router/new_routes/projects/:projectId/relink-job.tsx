import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import RelinkVariantTwin from 'routes/variantTwins/VariantTwinRelink/RelinkVariantTwin';

export { clientLoader } from './create-job-route';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.relinkVariantTwin} />,
};

export default function RelinkJobRoute() {
  return <RelinkVariantTwin />;
}
