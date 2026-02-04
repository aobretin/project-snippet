import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ExtractedFirstArgument, ExtractedReturnType } from '../index';
import { DataSetControllerApi } from 'api-gen/api';
import { useApi } from 'query/api';

export const useDeleteDataSet = (): UseMutationResult<
  ExtractedReturnType<DataSetControllerApi['deleteDataSet']>,
  unknown,
  ExtractedFirstArgument<DataSetControllerApi['deleteDataSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<DataSetControllerApi['deleteDataSet']>) => {
      const { data } = await api.dataSet.deleteDataSet(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getDataSets'] });
    },
  });
};

export const useUpdateRelinkingDetails = (): UseMutationResult<
  ExtractedReturnType<DataSetControllerApi['updateRelinkingDetails']>,
  unknown,
  ExtractedFirstArgument<DataSetControllerApi['updateRelinkingDetails']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DataSetControllerApi['updateRelinkingDetails']>
    ) => {
      const { data } = await api.dataSet.updateRelinkingDetails(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getDataSets'] });
    },
  });
};

export const useDeleteRelinkingDetails = (): UseMutationResult<
  ExtractedReturnType<DataSetControllerApi['deleteRelinkingDetails']>,
  unknown,
  ExtractedFirstArgument<DataSetControllerApi['deleteRelinkingDetails']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DataSetControllerApi['deleteRelinkingDetails']>
    ) => {
      const { data } = await api.dataSet.deleteRelinkingDetails(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getDataSets'] });
    },
  });
};

export const useAssignFieldTags = (): UseMutationResult<
  ExtractedReturnType<DataSetControllerApi['assignFieldTags']>,
  unknown,
  ExtractedFirstArgument<DataSetControllerApi['assignFieldTags']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<DataSetControllerApi['assignFieldTags']>) => {
      const { data } = await api.dataSet.assignFieldTags(config);
      return data;
    },
  });
};

export const useUpdateSchemaTags = (): UseMutationResult<
  ExtractedReturnType<DataSetControllerApi['updateSchema']>,
  unknown,
  ExtractedFirstArgument<DataSetControllerApi['updateSchema']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<DataSetControllerApi['updateSchema']>) => {
      const { data } = await api.dataSet.updateSchema(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};
