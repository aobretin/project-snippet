import { DetectionGroupsApi } from 'api-gen';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useCreateDetectionGroup = (): UseMutationResult<
  ExtractedReturnType<DetectionGroupsApi['createDetectionGroup']>,
  unknown,
  ExtractedFirstArgument<DetectionGroupsApi['createDetectionGroup']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionGroupsApi['createDetectionGroup']>
    ) => {
      const { data } = await api.detectionGroups.createDetectionGroup(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getAllDetectionGroups'],
      });
      queryClient.invalidateQueries({
        queryKey: ['getDetectionGroupById'],
      });
    },
  });
};

export const useUpdateDetectionGroup = (): UseMutationResult<
  ExtractedReturnType<DetectionGroupsApi['updateDetectionGroup']>,
  unknown,
  ExtractedFirstArgument<DetectionGroupsApi['updateDetectionGroup']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionGroupsApi['updateDetectionGroup']>
    ) => {
      const { data } = await api.detectionGroups.updateDetectionGroup(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getDetectionGroupById'],
      });
    },
  });
};

export const useDeleteDetectionGroup = (): UseMutationResult<
  ExtractedReturnType<DetectionGroupsApi['deleteDetectionGroup']>,
  unknown,
  ExtractedFirstArgument<DetectionGroupsApi['deleteDetectionGroup']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionGroupsApi['deleteDetectionGroup']>
    ) => {
      const { data } = await api.detectionGroups.deleteDetectionGroup(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getAllDetectionGroups'] });
      queryClient.invalidateQueries({ queryKey: ['getDetectionGroupById'] });
    },
  });
};
