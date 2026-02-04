import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { SdkActionApi } from 'api-gen/api';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getSdkActionsQuery = (
  params: ExtractedFirstArgument<SdkActionApi['listSimulateActions']>,
  api: Api
) => ({
  queryKey: ['listSimulateActions', params],
  queryFn: async () => api.sdkAction.listSimulateActions(params),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetSdkActionsQuery = (
  params: ExtractedFirstArgument<SdkActionApi['listSimulateActions']>
): UseQueryResult<Awaited<ReturnType<SdkActionApi['listSimulateActions']>>> => {
  const api = useApi();
  return useQuery(getSdkActionsQuery(params, api));
};
