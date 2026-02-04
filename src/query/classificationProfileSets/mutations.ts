import { ClassificationSetsApi } from 'api-gen';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useCreateClassificationProfileSet = (): UseMutationResult<
  ExtractedReturnType<ClassificationSetsApi['createClassificationSet']>,
  unknown,
  ExtractedFirstArgument<ClassificationSetsApi['createClassificationSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ClassificationSetsApi['createClassificationSet']>
    ) => {
      const { data } = await api.classificationProfileSets.createClassificationSet(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getAllClassificationSets', 'getAllClassificationSetsInfinite'],
      });
    },
  });
};

export const useEditClassificationProfileSet = (): UseMutationResult<
  ExtractedReturnType<ClassificationSetsApi['updateClassificationSet']>,
  unknown,
  ExtractedFirstArgument<ClassificationSetsApi['updateClassificationSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ClassificationSetsApi['updateClassificationSet']>
    ) => {
      const { data } = await api.classificationProfileSets.updateClassificationSet(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getClassificationSetById'],
      });
    },
  });
};

export const useDeleteClassificationProfileSet = (): UseMutationResult<
  ExtractedReturnType<ClassificationSetsApi['deleteClassificationSet']>,
  unknown,
  ExtractedFirstArgument<ClassificationSetsApi['deleteClassificationSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ClassificationSetsApi['deleteClassificationSet']>
    ) => {
      const { data } = await api.classificationProfileSets.deleteClassificationSet(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getAllClassificationSets'] });
      queryClient.invalidateQueries({ queryKey: ['getClassificationSetById'] });
    },
  });
};
