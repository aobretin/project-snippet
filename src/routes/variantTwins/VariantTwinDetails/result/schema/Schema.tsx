import Table from 'components/Table/Table';
import { useIntl } from 'react-intl';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

import { messages } from './messages';
import { getRawSimpleType } from 'lib/variantTwins';

export default function Schema() {
  const intl = useIntl();
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);

  function getTranslatedType(typeName: string): string {
    const intlKey = `type_${getRawSimpleType(typeName)}`;
    if (messages[intlKey]) {
      return intl.formatMessage(messages[intlKey]);
    }
    return typeName;
  }

  const fields = variantTwin.outputSchema?.fields ?? [];
  const rows = fields.map((f) => ({
    field: f['name'],
    dataType: f['type'].map(getTranslatedType),
  }));

  return (
    <div>
      {rows.length ? (
        <Table
          headers={[
            { name: 'field', label: intl.formatMessage(messages.fieldLabel), hideSort: true },
            { name: 'dataType', label: intl.formatMessage(messages.dataTypeLabel), hideSort: true },
          ]}
          rows={rows}
        />
      ) : (
        <div className="text-title-4 text-center">{intl.formatMessage(messages.noDataToShow)}</div>
      )}
    </div>
  );
}
