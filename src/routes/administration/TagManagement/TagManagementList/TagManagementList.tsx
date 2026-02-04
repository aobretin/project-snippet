import { useState } from 'react';
import { IntlShape, useIntl } from 'react-intl';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { MetaData, MetaDataGetRequest } from 'api-gen/api';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import { Loader } from 'components/Loader/Loader';
import Pagination from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import { useMetaData } from 'hooks/metaData/useMetaData';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';

import EmptyTags from '../EmptyTags/EmptyTags';
import useTags from '../useTags';
import { messages as rootMessages } from '../messages';
import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  { name: 'value', label: intl.formatMessage(messages.name) },
  { name: 'category', label: intl.formatMessage(messages.category), hideSort: true },
  { name: 'actions', label: '', hideSort: true, width: '50px' },
];

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function TagManagementList({
  searchParam,
  activeFilters,
  hasActiveFilters,
  setEditTag,
}: {
  searchParam: string;
  hasActiveFilters: boolean;
  activeFilters: Partial<MetaDataGetRequest>;
  setEditTag: (tag: MetaData) => void;
}) {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const tableHeader = generateTableHeader(intl);
  const [deleteTagId, setDeleteTagId] = useState<string | null>(null);

  const {
    sortByHeader,
    sortParams,
    tags,
    pageNumber,
    totalItems,
    setPageNumber,
    setNumberOfItems,
    numberOfItems,
    isLoading,
  } = useTags({
    itemsPerPage: DEFAULT_ITEMS_PER_PAGE,
    searchParam,
    ...activeFilters,
  });

  const { handleDeleteMetaData, isLoading: isLoadingMetaData } = useMetaData();

  const handleDeleteTagAssignmentRule = () => {
    handleDeleteMetaData(deleteTagId as string, {
      onSuccess() {
        addNotification({
          message: intl.formatMessage(messages.tagDeleteSuccess),
          type: NotificationTypes.SUCCESS,
        });
        setDeleteTagId(null);
      },
      onError() {
        addNotification({
          message: intl.formatMessage(messages.tagDeleteError),
          type: NotificationTypes.ERROR,
        });
      },
    });
  };

  if (isLoading) {
    return <Loader />;
  }

  return !tags?.length ? (
    <EmptyTags hasActiveFilters={hasActiveFilters} />
  ) : (
    <div className="flex flex-col h-full overflow-hidden">
      <Table
        headers={tableHeader}
        sortByHeader={sortByHeader}
        {...sortParams}
        rows={
          tags.map((tag) => {
            const { _id, value, category } = tag;

            return {
              id: _id,
              value,
              category: intl.formatMessage(rootMessages[category]),
              actions: (
                <div className="flex">
                  <Button onClick={() => setEditTag(tag)} variant="ghost">
                    <PencilIcon className="h-5 w-5 text-primary-gray-300" />
                  </Button>
                  <Button onClick={() => setDeleteTagId(_id as string)} variant="ghost">
                    <TrashIcon className="h-5 w-5 text-primary-gray-300" />
                  </Button>
                </div>
              ),
            };
          }) || []
        }
      />
      <Pagination
        currentPage={pageNumber}
        totalItems={totalItems}
        setPageNumber={setPageNumber}
        numberOfItems={numberOfItems}
        setNumberOfItems={setNumberOfItems}
      />
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteTagAssignmentRule}
        confirmButtonIsLoading={isLoadingMetaData}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteTagId(null)}
        open={!!deleteTagId}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </div>
  );
}
