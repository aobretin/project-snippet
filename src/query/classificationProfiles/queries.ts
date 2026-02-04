import { ClassificationProfilesApi } from 'api-gen/api';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ExtractedFirstArgument } from 'query/index';
import { Api, useApi } from 'query/api';

export const getClassificationProfilesForSetQuery = (
  setId: ExtractedFirstArgument<ClassificationProfilesApi['getAllProfilesForSet']>['setId'],
  api: Api
) => ({
  queryKey: ['getAllProfilesForSet', setId],
  queryFn: async () =>
    api.classificationProfiles.getAllProfilesForSet({
      setId,
    }),
  enabled: !!setId,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetClassificationProfilesForSetQuery = (
  setId: ExtractedFirstArgument<ClassificationProfilesApi['getAllProfilesForSet']>['setId']
): UseQueryResult<Awaited<ReturnType<ClassificationProfilesApi['getAllProfilesForSet']>>> => {
  const api = useApi();
  return useQuery(getClassificationProfilesForSetQuery(setId, api));
};

export function classificationProfileQueryKey(id: string) {
  return ['getClassificationProfileById', id];
}

export const getClassificationProfileByIdQuery = (
  id: ExtractedFirstArgument<ClassificationProfilesApi['getClassificationProfileById']>['id'],
  api: Api
) => ({
  queryKey: classificationProfileQueryKey(id),
  queryFn: async () =>
    api.classificationProfiles.getClassificationProfileById({
      id,
    }),
  enabled: !!id,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetClassificationProfileByIdQuery = (
  id: ExtractedFirstArgument<ClassificationProfilesApi['getClassificationProfileById']>['id']
): UseQueryResult<
  Awaited<ReturnType<ClassificationProfilesApi['getClassificationProfileById']>>
> => {
  const api = useApi();
  return useQuery(getClassificationProfileByIdQuery(id, api));
};
