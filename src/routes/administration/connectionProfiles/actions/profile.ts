import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { Api } from 'query/api';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { ActionFunctionArgs, useActionData, useNavigate } from 'react-router';
import { messages } from '../messages';
import { getApi } from 'router/utils';

async function create(api: Api, request: Request) {
  const data = await request.json();
  try {
    const response = await api.connectionProfiles.addConnectionProfile(data);
    const { _id } = response.data;
    return { success: true, newProfileId: _id, error: null, timestamp: Date.now() };
  } catch (e) {
    if (!isAxiosError(e)) {
      throw e;
    }
    return { success: false, newProfileId: '', error: e.response?.data, timestamp: Date.now() };
  }
}

async function update(api: Api, request: Request) {
  const data = await request.json();
  try {
    const response = await api.connectionProfiles.updateConnectionProfile(data);
    const { _id } = response.data;
    return { success: true, newProfileId: _id, error: null, timestamp: Date.now() };
  } catch (e) {
    if (!isAxiosError(e)) {
      throw e;
    }
    return { success: false, newProfileId: '', error: e.response?.data, timestamp: Date.now() };
  }
}

export async function connectionProfileAction({ request }: ActionFunctionArgs) {
  const api = getApi();
  if (request.method === 'POST') {
    return create(api, request);
  }
  if (request.method === 'PUT') {
    return update(api, request);
  }
  throw new Error('invalid method');
}

type ActionResult = {
  success: boolean;
  newProfileId: string;
  error?: null | { errorCode: string; errorMessage: string };
  timestamp: null | number;
};

export function useConnectionProfileActionResult(mode: 'edit' | 'create') {
  const intl = useIntl();
  const actionData = useActionData() as ActionResult | undefined;
  const { addNotification } = useNotifications();
  const client = useQueryClient();
  const navigate = useNavigate();

  const result = actionData || { success: false, newProfileId: '', error: null, timestamp: null };
  const { success, newProfileId, error, timestamp } = result;

  const successKey = mode === 'edit' ? 'updateProfileSuccess' : 'createProfileSuccess';
  const errorKey = mode === 'edit' ? 'updateProfileError' : 'createProfileError';

  useEffect(() => {
    if (timestamp === null) {
      return;
    }
    if (success) {
      addNotification({
        type: NotificationTypes.SUCCESS,
        message: intl.formatMessage(messages[successKey]),
      });
      client.invalidateQueries({ queryKey: ['getConnectionProfile', newProfileId] });
      navigate(`/administration/connection-profiles/${newProfileId}`);
    } else {
      addNotification({
        type: NotificationTypes.ERROR,
        message: intl.formatMessage(messages[errorKey], {
          errorMessage: error?.errorMessage || 'Unknown',
        }),
      });
    }
  }, [
    client,
    navigate,
    addNotification,
    success,
    newProfileId,
    error,
    timestamp,
    successKey,
    errorKey,
    intl,
  ]);
}
