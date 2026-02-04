import { useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link } from 'react-router';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Typography } from '@material-tailwind/react';

import { ClassificationSet } from 'api-gen/api';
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
import { useGetClassificationProfilesForSetQuery } from 'query/classificationProfiles/queries';
import { useDeleteClassificationProfile } from 'query/classificationProfiles/mutations';

import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'name',
    label: intl.formatMessage(messages.profileName),
    hideSort: true,
  },
  {
    name: 'description',
    label: intl.formatMessage(messages.profileDescription),
    hideSort: true,
    width: '25%',
  },
  {
    name: 'approvalStatus',
    label: intl.formatMessage(messages.approvalStatus),
    hideSort: true,
  },
  {
    name: 'profileId',
    label: intl.formatMessage(messages.profileId),
    hideSort: true,
    width: '20%',
  },
  {
    name: 'created',
    label: intl.formatMessage(messages.created),
    hideSort: true,
  },
  {
    name: 'actions',
    label: '',
    hideSort: true,
  },
];

export default function ClassificationProfileSetProfilesTable({
  classificationProfileSet,
  onNewProfile,
}: {
  classificationProfileSet: ClassificationSet;
  onNewProfile: () => void;
}) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const [deleteProfileId, setDeleteProfileId] = useState<string | null>(null);
  const { data, isPending } = useGetClassificationProfilesForSetQuery(classificationProfileSet.id);
  const {
    mutate: startDeleteClassificationProfile,
    isPending: isLoadingDeleteClassificationProfile,
  } = useDeleteClassificationProfile(deleteProfileId);
  const profilesResponse = data?.data;
  const { content: profiles } = profilesResponse ?? {};

  const handleDeleteClassificationProfile = () => {
    if (!deleteProfileId) return;
    startDeleteClassificationProfile(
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
      {profiles?.length ? (
        <Table
          cellWidth={12}
          headers={generateTableHeader(intl)}
          rows={
            profiles?.map(({ id, name, description, approvalStatus, created }) => {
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
          title={messages.noSetProfiles}
          paragraph={messages.createSetProfile}
          actions={
            <Button onClick={() => onNewProfile()} variant="outlined">
              <FormattedMessage {...messages.createButtonText} />
            </Button>
          }
        />
      )}
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteProfileModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteProfileButtonLabel)}
        confirmButtonAction={handleDeleteClassificationProfile}
        confirmButtonIsLoading={isLoadingDeleteClassificationProfile}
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
