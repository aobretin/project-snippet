import { IntlShape, useIntl } from 'react-intl';
import { User } from 'api-gen';
import { PencilIcon } from '@heroicons/react/24/outline';

import Button from 'components/Button/Button';
import { formatDateTime } from 'components/Datepicker/utils';
import { Loader } from 'components/Loader/Loader';
import Table, { Header } from 'components/Table/Table';
import Pagination from 'components/Table/Pagination';
import { extractGroupsValuesAndJoin, extractRolesValuesAndJoin } from 'lib/system';

import EmptyUsers from '../EmptyUsers/EmptyUsers';
import useUsers from '../useUsers';

import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  { name: 'username', label: intl.formatMessage(messages.username) },
  { name: 'email', label: intl.formatMessage(messages.email), hideSort: true },
  { name: 'groups', label: intl.formatMessage(messages.groups), hideSort: true },
  { name: 'roles', label: intl.formatMessage(messages.roles), hideSort: true },
  { name: 'added', label: intl.formatMessage(messages.added), hideSort: true },
  { name: 'actions', label: '', hideSort: true, width: '50px' },
];

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function UserManagementList({
  searchParam,
  setEditUser,
}: {
  searchParam: string;
  setEditUser: (user: User) => void;
}) {
  const intl = useIntl();
  const tableHeader = generateTableHeader(intl);
  const {
    sortByHeader,
    sortParams,
    users,
    pageNumber,
    totalItems,
    setPageNumber,
    setNumberOfItems,
    numberOfItems,
    isLoading,
  } = useUsers({
    itemsPerPage: DEFAULT_ITEMS_PER_PAGE,
    searchParam,
  });

  if (isLoading) {
    return <Loader />;
  }

  return !users?.length ? (
    <EmptyUsers />
  ) : (
    <div className="flex flex-col h-full overflow-hidden">
      <Table
        headers={tableHeader}
        sortByHeader={sortByHeader}
        {...sortParams}
        rows={
          users.map((user: User) => {
            const { username, email, groups, roles, added } = user;
            const capitalizedUsername = username.charAt(0).toUpperCase() + username.slice(1);

            return {
              capitalizedUsername,
              email,
              groups: extractGroupsValuesAndJoin(groups),
              roles: extractRolesValuesAndJoin(roles),
              added: formatDateTime(added),
              actions: (
                <div className="flex">
                  <Button onClick={() => setEditUser(user)} variant="ghost">
                    <PencilIcon className="h-5 w-5 text-primary-gray-300" />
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
    </div>
  );
}
