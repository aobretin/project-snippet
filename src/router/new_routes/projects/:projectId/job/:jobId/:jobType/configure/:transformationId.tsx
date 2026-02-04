import { FormattedMessage } from 'react-intl';
import { loadConfigureFieldData } from 'router/loaders/configurePseudonymizedField';
import { messages } from 'router/messages';
import { EditField } from 'routes/variantTwins/VariantTwinDetails/configure/pseudonymise/EditField';

export const handle = {
  getCrumb: () => <FormattedMessage {...messages.datasetProtection} />,
};

export const clientLoader = loadConfigureFieldData;

export default function EditTransformationRoute() {
  return <EditField />;
}
