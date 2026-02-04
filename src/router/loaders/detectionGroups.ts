import { LoaderFunctionArgs, useRouteLoaderData } from 'react-router';
import { getDetectionGroupByIdQuery } from 'query/detectionProfileGroups/queries';
import {
  getDetectionProfileByIdQuery,
  useGetDetectionProfileByIdQuery,
} from 'query/detectionProfiles/queries';
import { DETECTION_RULE_GROUP_PROFILE_DETAILS } from 'router/ids';
import { getApi, getQueryClient } from 'router/utils';
import { useEffect, useMemo, useState } from 'react';
import { DetectionProfile, DetectionProfileAnnotationsProcessingStatus } from 'api-gen/api';

const POLL_INTERVAL = 2_500;

export async function detectionGroupLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();

  const query = getDetectionGroupByIdQuery(params.groupId || '', api);

  return queryClient.fetchQuery(query);
}

export type DetectionProfileLoaderReturnType = Awaited<ReturnType<typeof detectionGroupLoader>>;

export async function detectionProfileByIdLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();

  const query = getDetectionProfileByIdQuery(params.profileId as string, api);

  return queryClient.fetchQuery(query);
}

export type DetectionProfileByIdLoaderReturnType = Awaited<
  ReturnType<typeof detectionProfileByIdLoader>
>;

export function isTaskProcessing(detectionProfile: DetectionProfile): boolean {
  return (
    !!detectionProfile.annotationsProcessingStatus &&
    !detectionProfile.annotationsProcessingErrorMessage &&
    detectionProfile.annotationsProcessingStatus ===
      DetectionProfileAnnotationsProcessingStatus.Running
  );
}

export function useDetectionProfile() {
  const { data: initialData } = useRouteLoaderData(
    DETECTION_RULE_GROUP_PROFILE_DETAILS
  ) as DetectionProfileByIdLoaderReturnType;
  const [latestProfile, setLatestProfile] = useState(initialData);

  const { data: polledDetectionProfile } = useGetDetectionProfileByIdQuery(
    latestProfile.id,
    isTaskProcessing(latestProfile) ? POLL_INTERVAL : undefined
  );

  const detectionProfile = useMemo(
    () => polledDetectionProfile?.data ?? initialData,
    [polledDetectionProfile, initialData]
  );

  const isCompleted =
    !detectionProfile.annotationsProcessingStatus ||
    detectionProfile.annotationsProcessingStatus ===
      DetectionProfileAnnotationsProcessingStatus.Completed;

  const isError =
    detectionProfile.annotationsProcessingStatus ===
    DetectionProfileAnnotationsProcessingStatus.Failed;

  const isProcessing = isTaskProcessing(detectionProfile);

  useEffect(() => {
    setLatestProfile(detectionProfile);
  }, [setLatestProfile, detectionProfile]);

  return {
    detectionProfile,
    isCompleted,
    isError,
    isProcessing,
  };
}
