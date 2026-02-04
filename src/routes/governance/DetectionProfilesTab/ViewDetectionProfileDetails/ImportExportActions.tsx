import { ArrowUpOnSquareIcon, ArrowDownOnSquareIcon } from '@heroicons/react/24/outline';
import Button from 'components/Button/Button';
import dayjs from 'dayjs';
import { useNotifications } from 'lib/contexts/notifications';
import { downloadData } from 'lib/downloadData';
import { NotificationTypes } from 'models/notifications';
import { useExportDetectionProfileConfig } from 'query/detectionProfiles/mutations';
import { useIntl } from 'react-intl';
import { useDetectionProfile } from 'router/loaders/detectionGroups';
import { messages } from './messages';
import ImportConfigurationModal from './ImportConfigurationModal';
import { useState } from 'react';

export default function ImportExportActions() {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const profile = useDetectionProfile();
  const { mutate: startExportDetectionProfile } = useExportDetectionProfileConfig();

  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);

  const handleExportDetectionProfile = () => {
    startExportDetectionProfile(
      {
        id: profile?.id as string,
      },
      {
        onSuccess(data) {
          downloadData(data, `${profile?.name} Export - ${dayjs(new Date()).format('MM-DD-YYYY')}`);

          addNotification({
            message: intl.formatMessage(messages.successDetectionProfileDownload),
            type: NotificationTypes.SUCCESS,
          });
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.networkErrorDownload),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <div className="flex flex-row">
      <Button
        onClick={() => setIsImportModalOpen(true)}
        variant="ghost"
        isIconButton
        className="text-gray-600"
      >
        <ArrowUpOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
      </Button>
      <Button
        onClick={handleExportDetectionProfile}
        variant="ghost"
        isIconButton
        className="text-gray-600"
      >
        <ArrowDownOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
      </Button>

      <ImportConfigurationModal
        profileId={profile?.id as string}
        open={isImportModalOpen}
        onClose={() => {
          setIsImportModalOpen(false);
        }}
      />
    </div>
  );
}
