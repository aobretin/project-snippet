import { useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { GroupDetails } from 'api-gen';
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import { Loader } from 'components/Loader/Loader';
import Table, { Header } from 'components/Table/Table';
import Pagination from 'components/Table/Pagination';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { extractRolesValuesAndJoin } from 'lib/system';
import { NotificationTypes } from 'models/notifications';
import { useDeleteGroup } from 'query/usersGroups/mutations';

import EmptyGroups from './EmptyGroups';
import useGroups from './useGroups';
import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  { name: 'groupName', label: intl.formatMessage(messages.groupName) },
  { name: 'numberOfUsers', label: intl.formatMessage(messages.numberOfUsers), hideSort: true },
  { name: 'usersRoles', label: intl.formatMessage(messages.usersRoles), hideSort: true },
  { name: 'edit', label: intl.formatMessage(messages.edit), hideSort: true },
  { name: 'actions', label: '', hideSort: true, width: '100px' },
];

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function ManageGroupList({
  setEditGroup,
  setIsAddModalOpen,
}: {
  setEditGroup: (group: GroupDetails) => void;
  setIsAddModalOpen: () => void;
}) {
  const intl = useIntl();
  const tableHeader = generateTableHeader(intl);
  const [deleteGroupId, setDeleteGroupId] = useState<string | null>(null);
  const { mutate: deleteGroup, isPending: isLoadingDeleteGroup } = useDeleteGroup();
  const { addNotification } = useNotifications();

  const {
    sortByHeader,
    sortParams,
    groups,
    pageNumber,
    totalItems,
    setPageNumber,
    setNumberOfItems,
    numberOfItems,
    isLoading,
  } = useGroups({
    searchParam: '',
    itemsPerPage: DEFAULT_ITEMS_PER_PAGE,
  });

  const handleDeleteGroup = () => {
    deleteGroup(
      { id: deleteGroupId as string },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.groupDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
          setDeleteGroupId(null);
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.groupDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  if (isLoading) {
    return <Loader />;
  }

  return !groups?.length ? (
    <EmptyGroups />
  ) : (
    <div className="flex flex-col h-full overflow-hidden">
      <Table
        headers={tableHeader}
        sortByHeader={sortByHeader}
        {...sortParams}
        rows={
          groups.map((group: GroupDetails) => {
            const { id, path, users, roles } = group;
            const groupName = path.slice(1, path.length);
            const capitalizedGroupName = groupName.charAt(0).toUpperCase() + groupName.slice(1);

            return {
              groupName: capitalizedGroupName,
              numberOfUsers: users.length,
              usersRoles: extractRolesValuesAndJoin(roles),
              // this will be replaced with group.edit when be is updated
              edit: NO_VALUE_PLACEHOLDER,
              actions: (
                <div className="flex">
                  <Button onClick={() => setEditGroup(group)} variant="ghost">
                    <PencilIcon className="h-5 w-5 text-primary-gray-300" />
                  </Button>
                  <Button onClick={() => setDeleteGroupId(id as string)} variant="ghost">
                    <TrashIcon className="h-5 w-5 text-primary-gray-300" />
                  </Button>
                </div>
              ),
            };
          }) || []
        }
      />
      <div className="flex pt-4">
        <Button variant="ghost" onClick={() => setIsAddModalOpen(true)} isIconButton>
          <PlusIcon className="h-5 w-5" />
          <FormattedMessage {...messages.addGroup} />
        </Button>
      </div>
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
        confirmButtonAction={handleDeleteGroup}
        confirmButtonIsLoading={isLoadingDeleteGroup}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteGroupId(null)}
        open={!!deleteGroupId}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </div>
  );
}
