import {
  getConnectionProfileQuery,
  getConnectionProfilesQuery,
} from 'query/connectionProfiles/queries';
import { LoaderFunctionArgs } from 'react-router';
import { getApi, getQueryClient } from 'router/utils';

export async function loadConnectionProfiles() {
  const api = getApi();
  const client = getQueryClient();

  const query = getConnectionProfilesQuery(api, false, true);
  const { data } = await client.fetchQuery(query);
  return data?.content || [];
}

export type ConnectionProfilesLoaderReturnType = Awaited<ReturnType<typeof loadConnectionProfiles>>;

export async function loadConnectionProfile({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const client = getQueryClient();
  const query = getConnectionProfileQuery(api, params.connectionProfileId || '');
  return client.fetchQuery(query);
}

export type ConnectionProfileLoaderReturnType = Awaited<ReturnType<typeof loadConnectionProfile>>;
