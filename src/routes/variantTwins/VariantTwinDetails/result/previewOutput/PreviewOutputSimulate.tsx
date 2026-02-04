import { messages } from './messages';
import { useGetVariantSimulateTablePreview } from 'query/variantTwins/queries';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import PreviewTable from '../../PreviewTable';
import { FormattedMessage } from 'react-intl';
import { SimulateVariantTwinConfig } from 'api-gen/api';
import { useState } from 'react';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import clsx from 'clsx';

export default function PreviewOutputSimulate() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const tables = Object.keys((variantTwin.config as SimulateVariantTwinConfig).tableConfigs);

  const [currentSelectedTable, setCurrentSelectedTable] = useState<string>(tables[0]);

  const { data, isLoading } = useGetVariantSimulateTablePreview({
    variantTwinId: variantTwin.id,
    table: currentSelectedTable,
  });

  return (
    <div className="flex flex-col h-full">
      <div className="pb-2 pt-2 mb-2 border-b border-primary-gray-40">
        <FormattedMessage {...messages.previewOutputTitle} />
      </div>
      <div className="flex h-full">
        <div className="min-w-[200px]">
          <span className="text-main font-medium">
            <FormattedMessage {...messages.tableTitle} />
          </span>
          <div>
            {tables.map((table) => (
              <div
                onClick={() => setCurrentSelectedTable(table)}
                className={clsx(
                  'mt-2 pt-1 pb-1 pl-2 pr-2 flex justify-between items-center hover:cursor-pointer hover:bg-primary-blue-30',
                  { ['bg-primary-blue-30']: table === currentSelectedTable }
                )}
                key={table}
              >
                <span className="text-primary-gray-900 max-w-[100px]">
                  <TruncatedText text={table} />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pl-4 ml-4 border-l border-primary-gray-40 h-full">
          <PreviewTable isLoading={isLoading} data={data?.data || []} />
        </div>
      </div>
    </div>
  );
}
