import { useRevalidator } from 'react-router';
import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { ClassificationProfilesApi, CreateClassificationProfileRequestBody } from 'api-gen/api';
import { ExtractedFirstArgument, ExtractedReturnType } from 'query/index';
import { useApi } from 'query/api';
import { classificationProfileQueryKey } from './queries';

type CreateClassificationProfileVariables = {
  file: File | null;
  config: CreateClassificationProfileRequestBody;
};
export const useCreateClassificationProfile = (): UseMutationResult<
  ExtractedReturnType<ClassificationProfilesApi['createClassificationProfile']>,
  unknown,
  CreateClassificationProfileVariables,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ file, config }) => {
      const { data } = await api.classificationProfiles.createClassificationProfile(file, config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getAllProfilesForSet'] });
      queryClient.invalidateQueries({ queryKey: ['getClassificationProfileById'] });
    },
  });
};

export const useUpdateClassificationProfile = (): UseMutationResult<
  ExtractedReturnType<ClassificationProfilesApi['updateClassificationProfile']>,
  unknown,
  ExtractedFirstArgument<ClassificationProfilesApi['updateClassificationProfile']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ClassificationProfilesApi['updateClassificationProfile']>
    ) => {
      const { data } = await api.classificationProfiles.updateClassificationProfile(config);
      return data;
    },
    onSuccess(profile) {
      queryClient.invalidateQueries({ queryKey: ['getAllProfilesForSet'] });
      queryClient.invalidateQueries({ queryKey: ['getClassificationProfileById'] });
      queryClient.invalidateQueries({ queryKey: classificationProfileQueryKey(profile.id) });
      revalidate();
    },
  });
};

export const useDeleteClassificationProfile = (
  id: string = ''
): UseMutationResult<
  ExtractedReturnType<ClassificationProfilesApi['deleteClassificationProfile']>,
  unknown,
  ExtractedFirstArgument<ClassificationProfilesApi['deleteClassificationProfile']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.classificationProfiles.deleteClassificationProfile({ id });
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getAllProfilesForSet'] });
      queryClient.invalidateQueries({ queryKey: ['getClassificationSetById'] });
    },
  });
};

export const useSetClassificationProfileApprovalStatus = (): UseMutationResult<
  ExtractedReturnType<ClassificationProfilesApi['setClassificationProfileApprovalStatus']>,
  unknown,
  ExtractedFirstArgument<ClassificationProfilesApi['setClassificationProfileApprovalStatus']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<
        ClassificationProfilesApi['setClassificationProfileApprovalStatus']
      >
    ) => {
      const { data } =
        await api.classificationProfiles.setClassificationProfileApprovalStatus(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getClassificationProfileById'] });
    },
  });
};
