import { useState } from 'react';
import { useIntl } from 'react-intl';
import { MetaData } from 'api-gen';

import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';

import AddEditGroupModal from './AddEditGroupModal';
import ManageGroupList from './ManageGroupList';
import { messages } from './messages';

export default function ManageGroups() {
  const intl = useIntl();
  const [editGroup, setEditGroup] = useState<MetaData | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  return (
    <PageCard>
      <div className="h-full">
        <CardHeader className="!mb-0" title={intl.formatMessage(messages.manageGroups)} />
        {(isAddModalOpen || !!editGroup) && (
          <AddEditGroupModal
            onClose={() => {
              setIsAddModalOpen(false);
              setEditGroup(null);
            }}
            editGroup={editGroup}
          />
        )}
        <ManageGroupList setEditGroup={setEditGroup} setIsAddModalOpen={setIsAddModalOpen} />
      </div>
    </PageCard>
  );
}
