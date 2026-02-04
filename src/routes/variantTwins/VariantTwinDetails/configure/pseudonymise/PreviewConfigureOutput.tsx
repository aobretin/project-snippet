import { messages } from './messages';
import { useGetVariantTwinUnprocessedOutputPreview } from 'query/variantTwins/queries';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import PreviewTable from '../../PreviewTable';
import { SuccessResult } from 'api-gen';

export default function PreviewConfigureOutput() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { data: rawData, isLoading } = useGetVariantTwinUnprocessedOutputPreview(variantTwin.id);
  const cleanData = rawData?.data
    .filter((field) => field.type === 'SUCCESS')
    .map((field) => (field as SuccessResult).record);

  return (
    <PreviewTable title={messages.outputPreview} isLoading={isLoading} data={cleanData || []} />
  );
}
