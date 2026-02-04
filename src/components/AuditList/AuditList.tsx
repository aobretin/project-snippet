import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { useNavigate, useRouteLoaderData } from 'react-router';
import { messages } from './messages';
import { InlineLoader } from 'components/Loader/Loader';
import Table, { Header } from 'components/Table/Table';
import Pagination from 'components/Table/Pagination';
import { useState } from 'react';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { useGetAuditEvents } from 'query/audit/queries';
import { AuditGetRequest, SortOrder, AuditResource } from 'api-gen/api';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import { formatDate } from 'components/Datepicker/utils';
import Button from 'components/Button/Button';
import AuditEventDetailsModal from './AuditEventDetailsModal';
import { DocumentIcon, PlusIcon } from '@heroicons/react/20/solid';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import ExportModal from './ExportModal';
import UsageReportModal from './UsageReportModal';
import { downloadData } from 'lib/downloadData';
import dayjs from 'dayjs';

interface AuditListProps {
  baseQuery?: AuditGetRequest;
  showUsageReportButton?: boolean;
}

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'type',
    label: intl.formatMessage(messages.typeHeader),
    hideSort: true,
  },
  {
    name: 'userName',
    label: intl.formatMessage(messages.userNameHeader),
    hideSort: true,
  },
  {
    name: 'timestamp',
    label: intl.formatMessage(messages.timestampHeader),
    hideSort: true,
  },
];

export const UNKNOWN_EVENT_TYPE = 'Unknown';
const DEFAULT_ITEMS_PER_PAGE = 10;
const dateUrlFormat = (date) => dayjs(date).format('MM-DD-YYYY');

export default function AuditList({ baseQuery, showUsageReportButton }: AuditListProps) {
  const intl = useIntl();
  const navigate = useNavigate();

  const [eventDetailsForPreview, setEventDetailsForPreview] = useState<AuditResource | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isUsageReportModalOpen, setIsUsageReportModalOpen] = useState<boolean>(false);

  const [pageNumber, setPageNumber] = useState<number>(1);
  const [numberOfItems, setNumberOfItems] = useState<number>(DEFAULT_ITEMS_PER_PAGE);

  const { auditEventsTypes } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { data, isPending: isLoading } = useGetAuditEvents({
    ...baseQuery,
    sortColumn: 'timestamp',
    sortOrder: SortOrder.Descending,
    pageNumber: pageNumber,
    numberOfItems,
  });

  const auditEvents = data?.data.content;
  const totalElements = data?.data.totalElements || 0;
  const eventTypes = Object.values(auditEventsTypes).map((type) => ({
    text: type.pretty,
    // the interface is generated with _default not default
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    value: type.default,
  }));

  const isLocalAudit = baseQuery?.dbOperationResultId;

  const handleExport = (isFiltering?: boolean) => {
    const fileName = `Audit Export ${dayjs(new Date()).format('MM-DD-YYYY')}`;
    // we can implement the logic here once we have the filters for audit
    const finalAuditData = isFiltering ? {} : auditEvents;

    downloadData(finalAuditData, fileName);
  };

  if (!auditEvents || isLoading) {
    return <InlineLoader />;
  }

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1 justify-end gap-2">
          {showUsageReportButton && (
            <Button onClick={() => setIsUsageReportModalOpen(true)}>
              <DocumentIcon className="h-4 w-4" strokeWidth={4} />
              <FormattedMessage {...messages.usageReportLabel} />
            </Button>
          )}
          <Button onClick={() => (isLocalAudit ? handleExport() : setIsExportModalOpen(true))}>
            <PlusIcon className="h-4 w-4" strokeWidth={4} />
            <FormattedMessage {...messages.exportBtnText} />
          </Button>
        </div>
      </CardHeader>
      {auditEvents?.length ? (
        <>
          <Table
            headers={generateTableHeader(intl)}
            rows={
              auditEvents?.map((auditEvent) => {
                const { _id, type, userName, timestamp } = auditEvent;

                const eventType = eventTypes.find((o) => o.value === type) ?? {
                  text: UNKNOWN_EVENT_TYPE,
                  value: UNKNOWN_EVENT_TYPE,
                };

                return {
                  id: _id,
                  type: (
                    <Button
                      onClick={() => setEventDetailsForPreview(auditEvent)}
                      variant="ghost"
                      className="p-0"
                    >
                      {eventType.text}
                    </Button>
                  ),
                  userName,
                  timestamp: formatDate(timestamp),
                };
              }) || []
            }
          />
          <Pagination
            currentPage={pageNumber}
            totalItems={totalElements}
            setPageNumber={setPageNumber}
            numberOfItems={numberOfItems}
            setNumberOfItems={setNumberOfItems}
          />
        </>
      ) : (
        <EmptyResults
          icon={<EmptyProjectsIcon />}
          title={messages.emptyEventsTitle}
          paragraph={messages.emptyEventsParagraph}
        />
      )}
      {eventDetailsForPreview && (
        <AuditEventDetailsModal
          eventTypes={eventTypes}
          auditEvent={eventDetailsForPreview}
          onClose={() => setEventDetailsForPreview(null)}
        />
      )}
      <ExportModal
        onConfirm={(hasFilteringActive) => {
          handleExport(hasFilteringActive);
          setIsExportModalOpen(false);
        }}
        open={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
      <UsageReportModal
        onConfirm={(dateFrom, dateTo) => {
          setIsUsageReportModalOpen(false);
          navigate(`./usage-report/${dateUrlFormat(dateFrom)}/${dateUrlFormat(dateTo)}`);
        }}
        open={isUsageReportModalOpen}
        onClose={() => setIsUsageReportModalOpen(false)}
      />
    </div>
  );
}
