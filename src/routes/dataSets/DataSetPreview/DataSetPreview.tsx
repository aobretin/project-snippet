import { useDataSetPreview } from 'query/dataSet/queries';
import { messages } from './messages';
import PreviewTable from 'routes/variantTwins/VariantTwinDetails/PreviewTable';
import { useNavigate, useParams } from 'react-router';
import { Loader } from 'components/Loader/Loader';
import Button from 'components/Button/Button';
import { FormattedMessage } from 'react-intl';

export default function DataSetPreview() {
  const navigate = useNavigate();
  const { dataSetId } = useParams();
  const { isLoading, data } = useDataSetPreview({ dataSetId: dataSetId as string, records: 50 });

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={() => navigate('..')} variant="outlined">
          <FormattedMessage {...messages.closeBtnText} />
        </Button>
      </div>

      <PreviewTable title={messages.previewDescription} isLoading={false} data={data?.data || []} />
    </>
  );
}
