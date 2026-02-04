import Body1 from 'components/Text/Body1';
import H2 from 'components/Text/H2';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Table from 'components/Table/Table';
import { useGetVariantTwinExports } from 'query/variantTwins/queries';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import { CloudArrowDownIcon } from '@heroicons/react/24/outline';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import Button from 'components/Button/Button';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import { formatDateTime } from 'components/Datepicker/utils';
import { getDestination } from 'lib/variantTwins';
import { formatNumberWithSeparator } from 'lib/utils';
import { EndpointType } from 'models/connectors';
import { VariantTwinExportTaskInfo, TaskStatus } from 'api-gen/api';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { useDownloadVariantTwinResult } from 'query/variantTwins/mutations';
import { downloadFile } from 'lib/downloadData';

export default function Exports() {
  const intl = useIntl();
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { data } = useGetVariantTwinExports(variantTwin.id);

  const { mutate: startExportDownload } = useDownloadVariantTwinResult();

  const handleExportDownload = (exportItem: VariantTwinExportTaskInfo) => {
    const exportFileName = `export-${formatDateTime(exportItem.startDate)}`;

    startExportDownload(
      {
        id: exportItem.id,
        filename: exportFileName,
      },
      {
        onSuccess(fileData) {
          downloadFile(exportFileName, fileData, 'csv');
        },
      }
    );
  };

  const exports = data?.data;
  const hasResults = !!exports?.length;

  return (
    <div className="text-black h-full flex flex-col">
      <div className="pt-2 pb-4">
        <H2>
          <FormattedMessage {...messages.title} />
        </H2>
        <Body1>
          <FormattedMessage {...messages.subtitle} />
        </Body1>
      </div>
      {!hasResults ? (
        <EmptyResults
          icon={<EmptyProjectsIcon />}
          title={messages.noExportsTitle}
          paragraph={messages.noExportsTitleParagraph}
        />
      ) : (
        <Table
          headers={[
            {
              name: 'outputDestination',
              label: intl.formatMessage(messages.outputDestination),
              hideSort: true,
            },
            {
              name: 'outputRecords',
              label: intl.formatMessage(messages.outputRecords),
              hideSort: true,
            },
            { name: 'created', label: intl.formatMessage(messages.started), hideSort: true },
            { name: 'status', label: intl.formatMessage(messages.status), hideSort: true },
            { name: 'actions', label: '', hideSort: true },
          ]}
          rows={
            exports?.map((exportItem) => {
              const canDownloadResults =
                ![TaskStatus.Running, TaskStatus.Submitted].includes(exportItem?.status) &&
                variantTwin?.dataSet?.records !== 0 &&
                exportItem.endpoint?.type === EndpointType.FILE_EXPORT;

              return {
                outputDestination: getDestination(exportItem.endpoint),
                outputRecords: formatNumberWithSeparator(variantTwin.dataSet?.records ?? 0),
                created: formatDateTime(exportItem?.startDate),
                status: intl.formatMessage(messages[exportItem.status.toLowerCase()]),
                actions: canDownloadResults ? (
                  <div className="flex">
                    <Button
                      variant="ghost"
                      onClick={() => handleExportDownload(exportItem)}
                      isIconButton
                    >
                      <CloudArrowDownIcon className="h-6 w-6 text-primary-gray-300" />
                    </Button>
                  </div>
                ) : (
                  NO_VALUE_PLACEHOLDER
                ),
              };
            }) || []
          }
        />
      )}
    </div>
  );
}
