import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useNavigate, useRouteLoaderData } from 'react-router';
import { TrashIcon } from '@heroicons/react/24/outline';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { MenuItem } from '@material-tailwind/react';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import Menu from 'components/Menu';
import { GOVERNANCE_DETECTION_PROFILES } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useDeleteDetectionGroup } from 'query/detectionProfileGroups/mutations';
import { useGetDetectionGroupByIdQuery } from 'query/detectionProfileGroups/queries';
import { DETECTION_RULE_GROUP_DETAILS } from 'router/ids';
import { DetectionProfileLoaderReturnType } from 'router/loaders/detectionGroups';

import CreateEditDetectionProfileGroupModal from '../CreateDetectionProfileGroup/CreateEditDetectionProfileGroupModal';
import CreateDetectionProfileModal from '../CreateDetectionProfileModal/CreateDetectionProfileModal';
import ViewDetectionProfileGroupDetailsSidebar from './ViewDetectionProfileGroupDetailsSidebar';
import ViewDetectionProfileGroupDetails from './ViewDetectionProfileGroupDetails';
import { messages } from './messages';

export default function ViewDetectionProfileGroup() {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const { data: { id: groupId } = {} } = useRouteLoaderData(
    DETECTION_RULE_GROUP_DETAILS
  ) as DetectionProfileLoaderReturnType;
  const { data: groupResponse } = useGetDetectionGroupByIdQuery(groupId as string);
  const { mutate: deleteGroup, isPending: isDeleteLoading } = useDeleteDetectionGroup();
  const group = (groupResponse as DetectionProfileLoaderReturnType)?.data;
  const { name, description, id, profilesCount } = group;

  const [isAddProfileOpen, setIsAddProfileOpen] = useState<boolean>(false);
  const [isCreateGroupModalOpen, setIsCreateGroupModalOpen] = useState(false);
  const [deleteGroupId, setDeleteGroupId] = useState<string | null>(null);

  const handleDeleteGroup = () => {
    deleteGroup(
      {
        id: deleteGroupId as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.groupDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });

          navigate(`/${GOVERNANCE_DETECTION_PROFILES}`);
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

  return (
    <TwoColumnLayout
      rightContent={
        <ViewDetectionProfileGroupDetails group={group} setIsAddProfileOpen={setIsAddProfileOpen} />
      }
      leftContent={<ViewDetectionProfileGroupDetailsSidebar group={group} />}
    >
      <CardHeader
        title={name}
        description={description}
        chip={{ label: intl.formatMessage(messages.group), color: 'bg-secondary-purple-50' }}
        className="!pb-0 !mb-15"
        hasBorder={false}
      >
        <Button onClick={() => setIsAddProfileOpen(true)}>
          <FormattedMessage {...messages.addProfileButton} />
        </Button>
        <Menu
          handler={
            <Button variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          <MenuItem
            disabled={profilesCount > 0}
            onClick={() => {
              setDeleteGroupId(id as string);
            }}
          >
            <FormattedMessage {...messages.deleteMenuText} />
          </MenuItem>
          <MenuItem onClick={() => setIsCreateGroupModalOpen(true)}>
            <FormattedMessage {...messages.editGroup} />
          </MenuItem>
        </Menu>
      </CardHeader>
      <CreateDetectionProfileModal
        open={isAddProfileOpen}
        group={group}
        onClose={() => setIsAddProfileOpen(false)}
      />
      {isCreateGroupModalOpen && (
        <CreateEditDetectionProfileGroupModal onClose={() => setIsCreateGroupModalOpen(false)} />
      )}
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteGroupModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteGroupButtonLabel)}
        confirmButtonAction={handleDeleteGroup}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteGroupId(null)}
        open={!!deleteGroupId}
        title={intl.formatMessage(messages.deleteGroupModalTitle)}
        hasConfirm={false}
      />
    </TwoColumnLayout>
  );
}
