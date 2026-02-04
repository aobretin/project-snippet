import { useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link, useNavigate, useParams } from 'react-router';
import { ClockIcon, EllipsisVerticalIcon, EyeIcon, PlusIcon } from '@heroicons/react/20/solid';
import { MenuItem, Tooltip } from '@material-tailwind/react';
import { TrashIcon } from '@heroicons/react/24/outline';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import { formatDate } from 'components/Datepicker/utils';
import { InlineLoader } from 'components/Loader/Loader';
import Menu from 'components/Menu';
import Pagination from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import { useDeleteDataSet } from 'query/dataSet/mutations';

import useDataSetsData from '../../dataSets/useDataSetsData';
import { messages } from './messages';
import { TaskStatus } from 'api-gen/api';

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'dataSetName',
    label: intl.formatMessage(messages.dataSet),
  },
  {
    name: 'records',
    label: intl.formatMessage(messages.records),
  },
  {
    name: 'variantTwins',
    label: intl.formatMessage(messages.variantTwins),
  },
  {
    name: 'created',
    label: intl.formatMessage(messages.created),
  },
  {
    label: '',
    name: 'actions',
    width: '1rem',
    hideSort: true,
  },
];

type CreateVariantTwinButtonProps = {
  datasetId: string;
  projectId?: string;
  status: TaskStatus;
};
function CreateVariantTwinButton({ datasetId, projectId, status }: CreateVariantTwinButtonProps) {
  const intl = useIntl();
  if (status !== TaskStatus.Completed) {
    return (
      <Tooltip
        content={intl.formatMessage(messages.newVariantTwinButtonDisabledLabel)}
        className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
        placement="bottom-end"
        disabled={false}
      >
        <div>
          <Button variant="ghost" isIconButton disabled>
            <ClockIcon className="h-5 w-5 text-primary-gray-300" />
          </Button>
        </div>
      </Tooltip>
    );
  }

  return (
    <Tooltip
      content={intl.formatMessage(messages.newVariantTwinButtonLabel)}
      className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
      placement="bottom-end"
    >
      <Button variant="ghost" isIconButton>
        <Link to={`/projects/${projectId}/create-job/${datasetId}`}>
          <PlusIcon className="h-5 w-5 text-primary-gray-300" />
        </Link>
      </Button>
    </Tooltip>
  );
}

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function ProjectDetailsDatasets() {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const { projectId } = useParams();
  const {
    dataSets,
    pageNumber,
    setPageNumber,
    numberOfItems,
    setNumberOfItems,
    totalItems,
    sortByHeader,
    sortParams,
    isLoading,
  } = useDataSetsData({ projectId: projectId as string, itemsPerPage: DEFAULT_ITEMS_PER_PAGE });
  const { mutate: deleteDataSet, isPending: isDeleteLoading } = useDeleteDataSet();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteConfirm = (dataSetId: string) => {
    handleDeleteVariantTwin(dataSetId);
    setDeleteId(null);
  };

  const handleDeleteVariantTwin = (dataSetId: string) => {
    deleteDataSet(
      { id: dataSetId as string },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.dataSetDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${errorMessage}`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const actionsColumn = (dataSetId: string, status: TaskStatus) => {
    return (
      <div className="flex">
        <CreateVariantTwinButton projectId={projectId} datasetId={dataSetId} status={status} />

        <Button onClick={() => navigate(`preview/${dataSetId}`)} variant="ghost">
          <EyeIcon className="h-5 w-5 text-primary-gray-300" />
        </Button>

        <Menu
          handler={
            <Button variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          <MenuItem
            onClick={() => {
              setDeleteId(dataSetId);
            }}
          >
            <FormattedMessage {...messages.deleteButtonLabel} />
          </MenuItem>
        </Menu>
        <ConfirmDialog
          text={intl.formatMessage(messages.deleteDataSetModalText)}
          confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
          confirmButtonAction={() => handleDeleteConfirm(dataSetId)}
          icon={<TrashIcon className="text-notification-error" />}
          confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
          onClose={() => setDeleteId(null)}
          open={deleteId === dataSetId}
          title={intl.formatMessage(messages.deleteDataSetModalTitle)}
          confirmButtonIsLoading={isDeleteLoading}
        />
      </div>
    );
  };

  if (!dataSets || isLoading) {
    return <InlineLoader />;
  }

  return (
    <div>
      {dataSets?.length ? (
        <>
          <Table
            headers={generateTableHeader(intl)}
            sortByHeader={sortByHeader}
            {...sortParams}
            rows={
              dataSets?.map(({ id, records, created, variantTwins, name, ingestStatus }) => ({
                id,
                dataSetName: name,
                records,
                variantTwins,
                created: created && formatDate(created),
                actions: actionsColumn(id, ingestStatus),
              })) || []
            }
          />
          <Pagination
            currentPage={pageNumber}
            totalItems={totalItems}
            setPageNumber={setPageNumber}
            numberOfItems={numberOfItems}
            setNumberOfItems={setNumberOfItems}
          />
        </>
      ) : (
        <div className="h-full pt-28">
          <EmptyResults
            icon={<EmptyProjectsIcon />}
            title={messages.emptyDatasetTitle}
            paragraph={messages.emptyDatasetParagraph}
            actions={
              <Link className="mt-4" to={`/projects/${projectId}/create-job`}>
                <Button variant="outlined">
                  <FormattedMessage {...messages.newVariantTwinButtonLabel} />
                </Button>
              </Link>
            }
          />
        </div>
      )}
    </div>
  );
}
