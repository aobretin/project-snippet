import { SystemApi } from 'api-gen';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ExtractedFirstArgument } from '../';
import { Api, useApi } from '../api';
import { AuthContextProvider, DataEmbassyPermissions } from 'lib/useAuth';
import { useContext } from 'react';

export const getGroupsQuery = (
  params: ExtractedFirstArgument<SystemApi['getGroups']>,
  api: Api,
  shouldMakeCall: boolean
) => ({
  queryKey: ['getGroups', params],
  queryFn: async () => api.system.getGroups(params),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
  enabled: shouldMakeCall,
});

export const useGetGroups = (
  params: ExtractedFirstArgument<SystemApi['getGroups']> = {}
): UseQueryResult<Awaited<ReturnType<SystemApi['getGroups']>>> => {
  const api = useApi();
  const { isAdmin, hasPermission } = useContext(AuthContextProvider);
  const shouldMakeCall = isAdmin || hasPermission(DataEmbassyPermissions.CanWriteDataSources);

  return useQuery(getGroupsQuery(params, api, shouldMakeCall));
};

export const getActionsQuery = (api: Api, enabled = true) => ({
  queryKey: ['getActions'],
  queryFn: async () => api.protectionRules.getActions(),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
  enabled,
});

export const getFeatureFlagsQuery = (api: Api) => ({
  queryKey: ['getFeatureFlags'],
  queryFn: async () => api.system.getFeatureFlags(),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});

export const getBuildInfoQuery = (api: Api) => ({
  queryKey: ['getBuildInfo'],
  queryFn: async () => api.system.getBuildInfo(),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});

export const useGetBuildInfo = (): UseQueryResult<
  Awaited<ReturnType<SystemApi['getBuildInfo']>>
> => {
  const api = useApi();

  return useQuery(getBuildInfoQuery(api));
};

export const getAuthType = (api: Api) => ({
  queryKey: ['getAuthType'],
  queryFn: () => api.system.getApiAuthenticationType(),
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});
