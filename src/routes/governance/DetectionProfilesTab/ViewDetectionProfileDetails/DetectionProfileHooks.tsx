import { useMemo } from 'react';
import {
  DetectionProfileFormValues,
  toLabelSetting,
  toListSetting,
  toRegexSetting,
} from './ViewDetectionProfileDetails';
import { useApi } from 'query/api';
import { DetectionProfile } from 'api-gen/api';

export function useUpdateDetectionProfile() {
  const api = useApi();

  return useMemo(
    () =>
      async function updateDetectionProfile(
        profile: DetectionProfile,
        values: DetectionProfileFormValues
      ) {
        return api.detectionProfile.updateDetectionProfileConfig({
          id: profile.id,
          batchSize: values.batchSize,
          chunkOverlap: values.chunkOverlap,
          chunkSize: values.chunkSize,
          labelSettings: values.labels.map(toLabelSetting),
          listSettings: values.list.map(toListSetting),
          regexSettings: values.regex.map(toRegexSetting),
        });
      },
    [api]
  );
}
