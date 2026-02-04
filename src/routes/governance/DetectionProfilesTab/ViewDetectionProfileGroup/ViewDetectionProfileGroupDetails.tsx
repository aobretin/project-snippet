import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link } from 'react-router';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Typography } from '@material-tailwind/react';

import { DetectionGroup } from 'api-gen/api';
import Button from 'components/Button/Button';
import { formatDate } from 'components/Datepicker/utils';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import { Loader } from 'components/Loader/Loader';
import Table, { Header } from 'components/Table/Table';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useGetDetectionProfilesForGroupQuery } from 'query/detectionProfiles/queries';
import { useDeleteDetectionProfile } from 'query/detectionProfiles/mutations';

import { messages } from '../ViewDetectionProfile/messages';
import { useState } from 'react';

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'name',
    label: intl.formatMessage(messages.profileNameTableHeader),
    hideSort: true,
  },
  {
    name: 'description',
    label: intl.formatMessage(messages.descriptionTableHeader),
    hideSort: true,
    width: '25%',
  },
  {
    name: 'approvalStatus',
    label: intl.formatMessage(messages.approvalStatusTableHeader),
    hideSort: true,
  },
  {
    name: 'profileId',
    label: intl.formatMessage(messages.profileIdTableHeader),
    hideSort: true,
    width: '20%',
  },
  {
    name: 'created',
    label: intl.formatMessage(messages.createdTableHeader),
    hideSort: true,
  },
  {
    name: 'actions',
    label: '',
    hideSort: true,
  },
];

export default function ViewDetectionProfileGroupDetails({
  group,
  setIsAddProfileOpen,
}: {
  group: DetectionGroup;
  setIsAddProfileOpen: (open: boolean) => void;
}) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const [deleteProfileId, setDeleteProfileId] = useState<string | null>(null);
  const { data, isPending } = useGetDetectionProfilesForGroupQuery(group.id);
  const { mutate: startDeleteDetectionProfile, isPending: isLoadingDeleteDetectionProfile } =
    useDeleteDetectionProfile(deleteProfileId);
  const groupProfiles = data?.data;

  const handleDeleteDetectionProfile = () => {
    if (!deleteProfileId) return;
    startDeleteDetectionProfile(
      { id: deleteProfileId },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.profileDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
          setDeleteProfileId(null);
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.profileDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  if (isPending) {
    return <Loader />;
  }

  return (
    <div className="h-full">
      {groupProfiles?.length ? (
        <Table
          cellWidth={12}
          headers={generateTableHeader(intl)}
          rows={
            groupProfiles?.map(({ id, name, description, approvalStatus, created }) => {
              return {
                id,
                name: (
                  <Typography
                    as={Link}
                    // we need this because Typography doesn't have the "to" prop
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    to={`profile/${id}`}
                    variant="small"
                    color="blue"
                    className="font-normal w-full flex"
                  >
                    <span className="flex-1 truncate mr-2">
                      <TruncatedText text={name} />
                    </span>
                  </Typography>
                ),
                description: description ? <TruncatedText text={description} /> : null,
                approvalStatus: intl.formatMessage(messages[approvalStatus]),
                profileId: id,
                created: created && formatDate(created),
                actions: (
                  <div className="flex justify-end">
                    <Button
                      variant="ghost"
                      size="S"
                      className="text-primary-gray-300"
                      isIconButton
                      onClick={() => setDeleteProfileId(id as string)}
                    >
                      <TrashIcon className="h-4 w-4" strokeWidth={2} />
                    </Button>
                  </div>
                ),
              };
            }) || []
          }
        />
      ) : (
        <EmptyResults
          icon={<EmptyProjectsIcon />}
          title={messages.noGroupProfiles}
          paragraph={messages.createGroupProfile}
          actions={
            <Button onClick={() => setIsAddProfileOpen(true)} variant="outlined">
              <FormattedMessage {...messages.createButtonText} />
            </Button>
          }
        />
      )}
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteProfileModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteProfileButtonLabel)}
        confirmButtonAction={handleDeleteDetectionProfile}
        confirmButtonIsLoading={isLoadingDeleteDetectionProfile}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteProfileId(null)}
        open={!!deleteProfileId}
        title={intl.formatMessage(messages.deleteProfileModalTitle)}
        hasConfirm={false}
      />
    </div>
  );
}
