import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { DetectionProfilesApi } from 'api-gen/api';
import { ExtractedFirstArgument, ExtractedReturnType } from 'query';
import { useApi } from 'query/api';
import { detectionProfileQueryKey } from './queries';
import { useRevalidator } from 'react-router';

export const useCreateDetectionProfile = (): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['createDetectionProfile']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['createDetectionProfile']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionProfilesApi['createDetectionProfile']>
    ) => {
      const { annotationsFile, ...properties } = config;

      const { data } = await api.detectionProfile.createDetectionProfile(
        annotationsFile,
        properties
      );
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getAllProfilesForGroup'] });
      queryClient.invalidateQueries({ queryKey: ['getDetectionGroupById'] });
    },
  });
};

export const useUpdateDetectionProfile = (): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['updateDetectionProfile']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['updateDetectionProfile']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionProfilesApi['updateDetectionProfile']>
    ) => {
      const { annotationsFile, ...properties } = config;

      const { data } = await api.detectionProfile.updateDetectionProfile(
        annotationsFile,
        properties
      );
      return data;
    },
    onSuccess(profile) {
      queryClient.invalidateQueries({ queryKey: ['getAllProfilesForGroup'] });
      queryClient.invalidateQueries({ queryKey: ['getDetectionGroupById'] });
      queryClient.invalidateQueries({ queryKey: detectionProfileQueryKey(profile.id) });
      revalidate();
    },
  });
};

export const useDeleteDetectionProfile = (
  id: string = ''
): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['deleteDetectionProfile']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['deleteDetectionProfile']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.detectionProfile.deleteDetectionProfile({ id });
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getAllProfilesForGroup'] });
      queryClient.invalidateQueries({ queryKey: ['getDetectionGroupById'] });
    },
  });
};

export const useSetDetectionProfileApprovalStatus = (): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['setDetectionProfileApprovalStatus']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['setDetectionProfileApprovalStatus']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionProfilesApi['setDetectionProfileApprovalStatus']>
    ) => {
      const { data } = await api.detectionProfile.setDetectionProfileApprovalStatus(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getDetectionProfileById'] });
    },
  });
};

export const useTestDetectionProfileConfig = (): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['testDetectionProfileConfig']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['testDetectionProfileConfig']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionProfilesApi['testDetectionProfileConfig']>
    ) => {
      const { data } = await api.detectionProfile.testDetectionProfileConfig(config);
      return data;
    },
  });
};

export const useExportDetectionProfileConfig = (): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['exportDetectionProfileConfig']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['exportDetectionProfileConfig']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionProfilesApi['exportDetectionProfileConfig']>
    ) => {
      const { data } = await api.detectionProfile.exportDetectionProfileConfig(config);
      return data;
    },
  });
};

export const useImportDetectionProfileConfig = (): UseMutationResult<
  ExtractedReturnType<DetectionProfilesApi['importDetectionProfileConfig']>,
  unknown,
  ExtractedFirstArgument<DetectionProfilesApi['importDetectionProfileConfig']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<DetectionProfilesApi['importDetectionProfileConfig']>
    ) => {
      const { data } = await api.detectionProfile.importDetectionProfileConfig(config);
      return data;
    },

    onSuccess(profile) {
      queryClient.invalidateQueries({ queryKey: ['getDetectionGroupById'] });
      queryClient.invalidateQueries({ queryKey: detectionProfileQueryKey(profile.id) });
      revalidate();
    },
  });
};
