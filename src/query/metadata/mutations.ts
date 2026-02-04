import { MetaDataApi } from 'api-gen';
import { ExtractedFirstArgument, ExtractedReturnType } from 'query';
import { useApi } from 'query/api';
import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';

export const useAddMetaData = (): UseMutationResult<
  ExtractedReturnType<MetaDataApi['addMetaData']>,
  unknown,
  ExtractedFirstArgument<MetaDataApi['addMetaData']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<MetaDataApi['addMetaData']>) => {
      const { data } = await api.metaData.addMetaData(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getMetaData'] });
    },
  });
};

export const useDeleteMetaData = (): UseMutationResult<
  ExtractedReturnType<MetaDataApi['deleteMetaData']>,
  unknown,
  ExtractedFirstArgument<MetaDataApi['deleteMetaData']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<MetaDataApi['deleteMetaData']>) => {
      const { data } = await api.metaData.deleteMetaData(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getMetaData'] });
    },
  });
};

export const useReplaceMetaData = (): UseMutationResult<
  ExtractedReturnType<MetaDataApi['replaceMetaData']>,
  unknown,
  ExtractedFirstArgument<MetaDataApi['replaceMetaData']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<MetaDataApi['replaceMetaData']>) => {
      const { data } = await api.metaData.replaceMetaData(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getMetaData'] });
    },
  });
};

export const useAddMultipleMetaData = (): UseMutationResult<
  ExtractedReturnType<MetaDataApi['addMultipleMetaData']>,
  unknown,
  ExtractedFirstArgument<MetaDataApi['addMultipleMetaData']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<MetaDataApi['addMultipleMetaData']>) => {
      const { data } = await api.metaData.addMultipleMetaData(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getMetaData'] });
    },
  });
};
