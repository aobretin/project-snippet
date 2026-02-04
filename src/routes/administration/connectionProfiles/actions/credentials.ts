import { useQueryClient } from '@tanstack/react-query';
import {
  AmazonConnectionProfileCredentials,
  AzureBlobStorageConnectionProfileCredentials,
  AzureDataLakeConnectionProfileCredentials,
  CassandraConnectionProfileCredentials,
  GcpConnectionProfileCredentials,
  JdbcConnectionProfileCredentials,
} from 'api-gen';
import { isAxiosError } from 'axios';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useEffect } from 'react';
import { ActionFunctionArgs, useActionData, useNavigate } from 'react-router';
import { messages } from '../messages';
import { useIntl } from 'react-intl';
import { getApi } from 'router/utils';

type UpdateCredentialsPayload = {
  credentials:
    | AmazonConnectionProfileCredentials
    | AzureBlobStorageConnectionProfileCredentials
    | AzureDataLakeConnectionProfileCredentials
    | CassandraConnectionProfileCredentials
    | GcpConnectionProfileCredentials
    | JdbcConnectionProfileCredentials;
  profile: {
    id: string;
    enabled: boolean;
    allowExport: boolean;
    allowIngestion: boolean;
  };
};

type ActionResult = {
  success: boolean;
  id: string;
  error?: null | { errorCode: string; errorMessage: string };
  timestamp: null | number;
};

export async function connectionProfileCredentialsAction({ request }: ActionFunctionArgs) {
  const api = getApi();
  const data: UpdateCredentialsPayload = await request.json();
  try {
    await api.connectionProfiles.updateConnectionProfileCredentials({
      id: data.profile.id,
      connectionProfileCredentials: data.credentials,
    });
    await api.connectionProfiles.updateConnectionProfile(data.profile);
    return { success: true, id: data.profile.id, error: null, timestamp: Date.now() };
  } catch (e) {
    if (!isAxiosError(e)) {
      throw e;
    }
    return { success: false, error: e.response?.data, timestamp: Date.now() };
  }
}

export function useConnectionProfileCredentialsActionResult() {
  const intl = useIntl();
  const actionData = useActionData() as ActionResult | undefined;
  const { addNotification } = useNotifications();
  const client = useQueryClient();
  const navigate = useNavigate();

  const result = actionData || { success: false, id: '', error: null, timestamp: null };
  const { success, id, error, timestamp } = result;

  useEffect(() => {
    if (timestamp === null) {
      return;
    }
    if (success) {
      addNotification({
        type: NotificationTypes.SUCCESS,
        message: intl.formatMessage(messages.updateProfileConfigSuccess),
      });
      client.invalidateQueries({ queryKey: ['getConnectionProfile', id] });
    } else {
      addNotification({
        type: NotificationTypes.ERROR,
        message: intl.formatMessage(messages.updateProfileConfigError),
      });
    }
  }, [client, navigate, addNotification, success, id, error, timestamp, intl]);
}
