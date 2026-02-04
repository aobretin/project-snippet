import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';
import { GroupsApi } from 'api-gen';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';

export const useCreateGroup = (): UseMutationResult<
  ExtractedReturnType<GroupsApi['addGroup']>,
  unknown,
  ExtractedFirstArgument<GroupsApi['addGroup']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<GroupsApi['addGroup']>) => {
      const { data } = await api.groups.addGroup(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getAllGroups'],
      });
    },
  });
};

export const useUpdateGroup = (): UseMutationResult<
  ExtractedReturnType<GroupsApi['updateGroup']>,
  unknown,
  ExtractedFirstArgument<GroupsApi['updateGroup']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<GroupsApi['updateGroup']>) => {
      const { data } = await api.groups.updateGroup(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getAllGroups'],
      });
    },
  });
};

export const useDeleteGroup = (): UseMutationResult<
  ExtractedReturnType<GroupsApi['deleteGroup']>,
  unknown,
  ExtractedFirstArgument<GroupsApi['deleteGroup']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<GroupsApi['deleteGroup']>) => {
      const { data } = await api.groups.deleteGroup(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getAllGroups'],
      });
    },
  });
};
