import { DetectionProfilesApi } from 'api-gen/api';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getDetectionProfilesForGroupQuery = (
  id: ExtractedFirstArgument<DetectionProfilesApi['getAllProfilesForGroup']>['id'],
  api: Api
) => ({
  queryKey: ['getAllProfilesForGroup', id],
  queryFn: async () =>
    api.detectionProfile.getAllProfilesForGroup({
      id,
    }),
  enabled: !!id,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetDetectionProfilesForGroupQuery = (
  id: ExtractedFirstArgument<DetectionProfilesApi['getAllProfilesForGroup']>['id']
): UseQueryResult<Awaited<ReturnType<DetectionProfilesApi['getAllProfilesForGroup']>>> => {
  const api = useApi();
  return useQuery(getDetectionProfilesForGroupQuery(id, api));
};

export function detectionProfileQueryKey(id: string) {
  return ['getDetectionProfileById', id];
}

export const getDetectionProfileByIdQuery = (
  id: ExtractedFirstArgument<DetectionProfilesApi['getDetectionProfileById']>['id'],
  api: Api,
  refetchInterval?: number
) => ({
  queryKey: detectionProfileQueryKey(id),
  queryFn: async () =>
    api.detectionProfile.getDetectionProfileById({
      id,
    }),
  enabled: !!id,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
  refetchInterval,
});

export const useGetDetectionProfileByIdQuery = (
  id: ExtractedFirstArgument<DetectionProfilesApi['getDetectionProfileById']>['id'],
  refetchInterval?: number
): UseQueryResult<Awaited<ReturnType<DetectionProfilesApi['getDetectionProfileById']>>> => {
  const api = useApi();
  return useQuery(getDetectionProfileByIdQuery(id, api, refetchInterval));
};
