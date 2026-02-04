import { FormattedMessage } from 'react-intl';
import { messages } from 'router/messages';
import CreateVariantTwin from 'routes/variantTwins/VariantTwinCreate/CreateVariantTwin';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.editVariantTwin} />,
};

export default function EditVariantTwinRoute() {
  return <CreateVariantTwin />;
}
