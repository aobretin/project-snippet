import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { GroupsApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getGroupsQuery = (
  params: ExtractedFirstArgument<GroupsApi['getAllGroups']>,
  api: Api
) => ({
  queryKey: ['getAllGroups', params],
  queryFn: async () => api.groups.getAllGroups(params),
});

export const useGetUsers = (
  params: ExtractedFirstArgument<GroupsApi['getAllGroups']>
): UseQueryResult<Awaited<ReturnType<GroupsApi['getAllGroups']>>> => {
  const api = useApi();

  return useQuery(getGroupsQuery(params, api));
};
