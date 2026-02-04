import { useState } from 'react';
import { FormattedMessage } from 'react-intl';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { Loader } from 'components/Loader/Loader';
import SearchElement from 'components/SearchElement/SearchElement';
import { useGetDetectionGroups } from 'query/detectionProfileGroups/queries';

import CreateEditDetectionProfileGroupModal from './CreateDetectionProfileGroup/CreateEditDetectionProfileGroupModal';
import CreateDetectionProfileModal from './CreateDetectionProfileModal/CreateDetectionProfileModal';
import EmptyDetectionProfileGroups from './EmptyDetectionProfileGroups/EmptyDetectionProfileGroups';
import DetectionGroupCards from './ViewDetectionProfileGroup/DetectionGroupCards';
import { messages } from './messages';

export default function DetectionProfileGroups() {
  const { data, isLoading } = useGetDetectionGroups({});
  const detectionGroups = data?.data;

  const [searchParam, setSearchParam] = useState<string>('');
  const [isCreateNewProfileOpen, setIsCreateNewProfileOpen] = useState<boolean>(false);
  const [isCreateGroupModalOpen, setIsCreateGroupModalOpen] = useState<boolean>(false);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!detectionGroups?.length && <SearchElement setSearchParam={setSearchParam} />}
          <div className="flex gap-2 ml-auto items-center">
            <Button
              disabled={!detectionGroups?.length}
              size="S"
              variant="outlined"
              onClick={() => setIsCreateNewProfileOpen(true)}
            >
              <FormattedMessage {...messages.createNewProfileText} />
            </Button>
            <Button size="S" onClick={() => setIsCreateGroupModalOpen(true)}>
              <FormattedMessage {...messages.createNewGroupButtonText} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CreateDetectionProfileModal
        open={isCreateNewProfileOpen}
        onClose={() => setIsCreateNewProfileOpen(false)}
      />
      {isCreateGroupModalOpen && (
        <CreateEditDetectionProfileGroupModal onClose={() => setIsCreateGroupModalOpen(false)} />
      )}
      {!detectionGroups?.length ? (
        <EmptyDetectionProfileGroups onClick={() => setIsCreateGroupModalOpen(true)} />
      ) : (
        <DetectionGroupCards searchParam={searchParam} />
      )}
    </div>
  );
}
