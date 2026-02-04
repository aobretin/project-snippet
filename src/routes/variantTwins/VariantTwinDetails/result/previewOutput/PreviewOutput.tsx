import { messages } from './messages';
import { useGetVariantTwinResultOutputPreview } from 'query/variantTwins/queries';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import PreviewTable from '../../PreviewTable';

export default function PreviewOutput() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { data, isLoading } = useGetVariantTwinResultOutputPreview(variantTwin.id);

  return (
    <PreviewTable
      title={messages.previewOutputTitle}
      isLoading={isLoading}
      data={data?.data || []}
    />
  );
}
