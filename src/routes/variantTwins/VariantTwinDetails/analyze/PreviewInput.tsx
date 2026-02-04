import { PreviewInputRequest } from 'api-gen/api';
import { usePreviewDataSetInput } from 'query/dataSet/queries';
import { messages } from './messages';
import PreviewTable from '../PreviewTable';
import { useIntl } from 'react-intl';

export default function PreviewInput({ dataSetId, records }: PreviewInputRequest) {
  const intl = useIntl();
  const inputRecords = usePreviewDataSetInput({ dataSetId, records });
  const inputRecordsData = inputRecords.data?.data;

  return inputRecordsData ? (
    <PreviewTable title={messages.previewDescription} isLoading={false} data={inputRecordsData} />
  ) : (
    <div className="text-title-4 text-center">{intl.formatMessage(messages.noDataToShow)}</div>
  );
}
