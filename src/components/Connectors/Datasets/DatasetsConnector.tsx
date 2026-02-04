import { useIntl } from 'react-intl';
import FormSelect from 'components/form/FormSelect';
import { messages } from './messages';
import { useGetDataSets } from 'query/dataSet/queries';
import { useMemo } from 'react';
import { DataSet, SortOrder, TaskStatus } from 'api-gen/api';

function isAvailable(dataset: DataSet): boolean {
  return dataset.ingestStatus === TaskStatus.Completed;
}

type DatasetsConnectorProps = {
  dataSetId?: string;
  projectId?: string;
};

export default function DatasetsConnector({ dataSetId, projectId }: DatasetsConnectorProps) {
  const intl = useIntl();

  const { data, isPending: isLoading } = useGetDataSets({
    projectId,
    sortColumn: 'created',
    sortOrder: SortOrder.Descending,
  });

  const dataSetOptions = useMemo(
    () =>
      data?.data?.content.map((dataset) => ({
        label: `${dataset.name ?? 'Unnamed dataset'} (${intl.formatDate(dataset.created)} ${intl.formatTime(dataset.created)})`,
        value: dataset.id,
        disabled: !isAvailable(dataset),
      })),
    [data?.data?.content, intl]
  );

  if (isLoading) return null;

  return (
    <div className="flex flex-col">
      <section className="flex flex-row gap-4">
        <FormSelect
          label={intl.formatMessage(messages.datasets)}
          rules={{ required: intl.formatMessage(messages.datasetsRequiredError) }}
          name="dataSetId"
          defaultValue={dataSetId}
          options={
            dataSetOptions?.length
              ? dataSetOptions
              : [{ label: 'No Datasets Available', value: '1', disabled: true }]
          }
          required
        />
      </section>
    </div>
  );
}
