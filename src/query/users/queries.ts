import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { UsersApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getUsersQuery = (params: ExtractedFirstArgument<UsersApi['getUsers']>, api: Api) => ({
  queryKey: ['getUsers', params],
  queryFn: async () => api.users.getUsers(params),
});

export const getAllUsersQuery = (
  params: ExtractedFirstArgument<UsersApi['getAllUsers']>,
  api: Api
) => ({
  queryKey: ['getAllUsers', params],
  queryFn: async () => api.users.getAllUsers(params),
});

export const useGetUsers = (
  params: ExtractedFirstArgument<UsersApi['getUsers']>
): UseQueryResult<Awaited<ReturnType<UsersApi['getUsers']>>> => {
  const api = useApi();

  return useQuery(getUsersQuery(params, api));
};

export const useGetAllUsers = (
  params: ExtractedFirstArgument<UsersApi['getAllUsers']>
): UseQueryResult<Awaited<ReturnType<UsersApi['getAllUsers']>>> => {
  const api = useApi();

  return useQuery(getAllUsersQuery(params, api));
};
