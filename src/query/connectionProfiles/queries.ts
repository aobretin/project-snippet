import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { ConnectionProfilesApi } from 'api-gen/api';
import { Api, useApi } from 'query/api';

export function getConnectionProfilesQuery(api: Api, skip: boolean, refetch: boolean) {
  return {
    queryKey: ['getConnectionProfiles'],
    queryFn: () => {
      return api.connectionProfiles.getConnectionProfiles({});
    },
    skip,
    retry: refetch,
    refetchOnWindowFocus: refetch,
  };
}

export const useGetConnectionProfiles = (
  skip = false,
  refetch = true
): UseQueryResult<Awaited<ReturnType<ConnectionProfilesApi['getConnectionProfiles']>>> => {
  const api = useApi();

  return useQuery(getConnectionProfilesQuery(api, skip, refetch));
};

export function getConnectionProfileQuery(api: Api, id: string) {
  return {
    queryKey: ['getConnectionProfile', id],
    queryFn: () => {
      return api.connectionProfiles.getConnectionProfileById({ id });
    },
  };
}
