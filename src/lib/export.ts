import { NotificationTypes } from 'models/notifications';
import { useExportBulk } from 'query/config/mutations';
import { useNotifications } from './contexts/notifications';
import { ExportType } from 'api-gen/api';
import { downloadData } from './downloadData';
import { withFormattedApiError } from 'query/api';
import dayjs from 'dayjs';

export const useExport = (fileName: string, exportErrorMessage: string) => {
  const { mutate: startBulkDownload } = useExportBulk();
  const { addNotification } = useNotifications();

  return (exportType: ExportType) => {
    startBulkDownload(
      {
        exportType,
      },
      {
        onSuccess(data) {
          downloadData(data, `${fileName} ${dayjs(new Date()).format('MM-DD-YYYY')}`);
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${exportErrorMessage}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };
};
