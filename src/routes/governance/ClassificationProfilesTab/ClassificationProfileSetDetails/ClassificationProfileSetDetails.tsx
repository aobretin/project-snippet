import { useState } from 'react';
import { useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { MenuItem, Tooltip } from '@material-tailwind/react';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import Menu from 'components/Menu';
import { GOVERNANCE_CLASSIFICATION_PROFILES } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useDeleteClassificationProfileSet } from 'query/classificationProfileSets/mutations';
import { useGetClassificationProfileSetByIdQuery } from 'query/classificationProfileSets/queries';
import { CLASSIFICATION_PROFILE_SET_DETAILS } from 'router/ids';
import { ClassificationProfileSetLoaderReturnType } from 'router/loaders/classificationProfileSet';

import CreateEditClassificationProfileSet from '../CreateEditClassificationProfileSet/CreateEditClassificationProfileSet';
import ClassificationProfileSetSidebar from './ClassificationProfileSetSidebar';
import ClassificationProfileSetProfilesTable from './ClassificationProfileSetProfilesTable';
import { messages } from './messages';
import ClassificationProfileModal from '../ClassificationProfileModal';

export default function ClassificationProfileSetDetails() {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [isClassificationProfileModalOpen, setIsClassificationProfileModalOpen] = useState(false);

  const { data: { id: classificationProfileId } = {} } = useRouteLoaderData(
    CLASSIFICATION_PROFILE_SET_DETAILS
  ) as ClassificationProfileSetLoaderReturnType;
  const { data: classificationProfileSetResponse } = useGetClassificationProfileSetByIdQuery(
    classificationProfileId as string
  );
  const classificationProfileSet = (
    classificationProfileSetResponse as ClassificationProfileSetLoaderReturnType
  )?.data;

  const { mutate: deleteClassificationProfileSet, isPending: isDeleteLoading } =
    useDeleteClassificationProfileSet();
  const { name, description, id, profileCount } = classificationProfileSet;
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteProfileId, setDeleteProfileId] = useState<string | null>(null);

  const handleDeleteClassificationProfileSet = () => {
    deleteClassificationProfileSet(
      {
        id: deleteProfileId as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.profileSetDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
          setDeleteProfileId(null);
          navigate(`/${GOVERNANCE_CLASSIFICATION_PROFILES}`);
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.profileSetDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <TwoColumnLayout
      rightContent={
        <ClassificationProfileSetProfilesTable
          classificationProfileSet={classificationProfileSet}
          onNewProfile={() => setIsClassificationProfileModalOpen(true)}
        />
      }
      leftContent={
        <ClassificationProfileSetSidebar classificationProfileSet={classificationProfileSet} />
      }
    >
      <CardHeader
        title={name}
        description={description}
        chip={{ label: intl.formatMessage(messages.profileSet), color: 'bg-secondary-purple-50' }}
        className="!pb-0 !mb-15"
        hasBorder={false}
      >
        <Button onClick={() => setIsClassificationProfileModalOpen(true)}>
          <FormattedMessage {...messages.addProfileButton} />
        </Button>
        <Menu
          handler={
            <Button variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          <MenuItem onClick={() => setIsCreateModalOpen(true)}>
            <FormattedMessage {...messages.editProfileSet} />
          </MenuItem>
          {profileCount ? (
            <Tooltip
              content={intl.formatMessage(messages.disabledTooltipText)}
              className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
              placement="bottom-start"
            >
              <div>
                <Button
                  variant="ghost"
                  disabled={!!profileCount}
                  onClick={() => setDeleteProfileId(id as string)}
                  className={clsx('text-primary-gray-700 pl-3')}
                >
                  <FormattedMessage {...messages.deleteProfileSet} />
                </Button>
              </div>
            </Tooltip>
          ) : (
            <MenuItem onClick={() => setDeleteProfileId(id as string)}>
              <FormattedMessage {...messages.deleteProfileSet} />
            </MenuItem>
          )}
        </Menu>
      </CardHeader>
      {isCreateModalOpen && (
        <CreateEditClassificationProfileSet onClose={() => setIsCreateModalOpen(false)} />
      )}
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteProfileSet)}
        confirmButtonAction={handleDeleteClassificationProfileSet}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteProfileId(null)}
        open={!!deleteProfileId}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
      <ClassificationProfileModal
        open={isClassificationProfileModalOpen}
        set={classificationProfileSet}
        onClose={() => setIsClassificationProfileModalOpen(false)}
      />
    </TwoColumnLayout>
  );
}
