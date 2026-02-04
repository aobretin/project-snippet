import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useApi } from 'query/api';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router';
import { messages } from '../messages';

export default function useDeleteProfile(id?: string) {
  const intl = useIntl();
  const api = useApi();
  const queryClient = useQueryClient();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  return async () => {
    if (!id) {
      return;
    }

    try {
      api.connectionProfiles.deleteConnectionProfile({ id });
      queryClient.invalidateQueries({ queryKey: ['getConnectionProfiles'] });
      addNotification({
        type: NotificationTypes.SUCCESS,
        message: intl.formatMessage(messages.deleteSuccess),
      });
      navigate('/administration/connection-profiles');
    } catch (e) {
      if (!isAxiosError(e)) {
        throw e;
      }
      const errorMessage = e.response?.data?.errorMessage || 'UNKNOWN';
      addNotification({
        type: NotificationTypes.ERROR,
        message: intl.formatMessage(messages.deleteError, { errorMessage }),
      });
    }
  };
}
