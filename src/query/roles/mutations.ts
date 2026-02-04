import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';
import { RolesApi } from 'api-gen/api';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';

export const useExportAllRoles = (): UseMutationResult<
  ExtractedReturnType<RolesApi['exportAllRoles']>,
  unknown,
  ExtractedFirstArgument<RolesApi['exportAllRoles']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<RolesApi['exportAllRoles']>) => {
      const { data } = await api.roles.exportAllRoles(config);
      return data;
    },
  });
};

export const useDeleteRole = (): UseMutationResult<
  ExtractedReturnType<RolesApi['deleteRole']>,
  unknown,
  ExtractedFirstArgument<RolesApi['deleteRole']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<RolesApi['deleteRole']>) => {
      const { data } = await api.roles.deleteRole(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getRoles'] });
    },
  });
};

export const useCreateRole = (): UseMutationResult<
  ExtractedReturnType<RolesApi['addRole']>,
  unknown,
  ExtractedFirstArgument<RolesApi['addRole']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<RolesApi['addRole']>) => {
      const { data } = await api.roles.addRole(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getRoles'] });
    },
  });
};

export const useUpdateRole = (): UseMutationResult<
  ExtractedReturnType<RolesApi['updateRole']>,
  unknown,
  ExtractedFirstArgument<RolesApi['updateRole']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<RolesApi['updateRole']>) => {
      const { data } = await api.roles.updateRole(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getRoles'] });
    },
  });
};
