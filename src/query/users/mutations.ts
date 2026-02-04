import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';
import { UsersApi } from 'api-gen/api';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';

export const useSetUserRoles = (): UseMutationResult<
  ExtractedReturnType<UsersApi['setUserRoles']>,
  unknown,
  ExtractedFirstArgument<UsersApi['setUserRoles']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<UsersApi['setUserRoles']>) => {
      const { data } = await api.users.setUserRoles(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getUsers'] });
    },
  });
};

export const useSetUserGroups = (): UseMutationResult<
  ExtractedReturnType<UsersApi['setUserGroups']>,
  unknown,
  ExtractedFirstArgument<UsersApi['setUserGroups']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<UsersApi['setUserGroups']>) => {
      const { data } = await api.users.setUserGroups(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getUsers'] });
    },
  });
};
