import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { RolesApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getRolesQuery = (params: ExtractedFirstArgument<RolesApi['getRoles']>, api: Api) => ({
  queryKey: ['getRoles', params],
  queryFn: async () => api.roles.getRoles(params),
});

export const useGetRoles = (
  params: ExtractedFirstArgument<RolesApi['getRoles']>
): UseQueryResult<Awaited<ReturnType<RolesApi['getRoles']>>> => {
  const api = useApi();

  return useQuery(getRolesQuery(params, api));
};

export const getRoleByIdQuery = (
  params: ExtractedFirstArgument<RolesApi['getRoleById']>,
  api: Api
) => ({
  queryKey: ['getRoleById', params],
  queryFn: async () => api.roles.getRoleById(params),
});

export const useGetRoleById = (
  params: ExtractedFirstArgument<RolesApi['getRoleById']>
): UseQueryResult<Awaited<ReturnType<RolesApi['getRoleById']>>> => {
  const api = useApi();

  return useQuery(getRoleByIdQuery(params, api));
};
