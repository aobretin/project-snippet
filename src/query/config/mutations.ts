import { UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { ExportApi } from 'api-gen';
import { RolesApi } from 'api-gen/api';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';

export const useExportBulk = (): UseMutationResult<
  ExtractedReturnType<ExportApi['exportAll']>,
  unknown,
  ExtractedFirstArgument<ExportApi['exportAll']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<ExportApi['exportAll']>) => {
      const { data } = await api.export.exportAll(config);
      return data;
    },
  });
};

export const useExport = (): UseMutationResult<
  ExtractedReturnType<ExportApi['_export']>,
  unknown,
  ExtractedFirstArgument<ExportApi['_export']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<ExportApi['_export']>) => {
      const { data } = await api.export._export(config);
      return data;
    },
  });
};

export const useImport = (): UseMutationResult<
  ExtractedReturnType<ExportApi['_import']>,
  unknown,
  ExtractedFirstArgument<ExportApi['_import']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<ExportApi['_import']>) => {
      const { data } = await api.export._import(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getMetaData'] });
    },
  });
};

export const useImportRoles = (): UseMutationResult<
  ExtractedReturnType<RolesApi['importAllRoles']>,
  unknown,
  ExtractedFirstArgument<RolesApi['importAllRoles']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<RolesApi['importAllRoles']>) => {
      const { data } = await api.roles.importAllRoles(config);
      return data;
    },

    onSuccess() {
      // add roles invalidation here
      queryClient.invalidateQueries({ queryKey: ['getMetaData'] });
    },
  });
};
