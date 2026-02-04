import { useState } from 'react';
import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router';
import { MetaData } from 'api-gen';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { InlineLoader } from 'components/Loader/Loader';
import SearchElement from 'components/SearchElement/SearchElement';
import { useGetUsers } from 'query/users/queries';

import EditUserModal from './EditUserModal/EditUserModal';
import UserManagementList from './UserManagementList/UserManagementList';
import { messages } from './messages';

export default function UserManagement() {
  const [searchParam, setSearchParam] = useState<string>('');
  const [editUser, setEditUser] = useState<MetaData | null>(null);

  const { data, isLoading } = useGetUsers({});
  const usersResponse = data?.data;
  const { content: users } = usersResponse ?? {};

  if (isLoading) {
    return <InlineLoader />;
  }

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!users?.length && <SearchElement setSearchParam={setSearchParam} />}

          <div className="flex gap-2 ml-auto items-center">
            <Link to="manage-groups">
              <Button>
                <FormattedMessage {...messages.manageGroupsButton} />
              </Button>
            </Link>
          </div>
        </div>
      </CardHeader>
      {!!editUser && (
        <EditUserModal
          onClose={() => {
            setEditUser(null);
          }}
          editUser={editUser}
        />
      )}
      <UserManagementList searchParam={searchParam} setEditUser={setEditUser} />
    </div>
  );
}
