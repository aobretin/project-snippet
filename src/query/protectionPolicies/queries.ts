import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { PolicyApi } from 'api-gen/api';
import { Api, useApi } from 'query/api';

export const getProtectionPolicyQuery = (api: Api) => ({
  queryKey: ['getPolicy'],
  queryFn: async () => api.protectionPolicy.getPolicy(),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetProtectionPolicyQuery = (): UseQueryResult<
  Awaited<ReturnType<PolicyApi['getPolicy']>>
> => {
  const api = useApi();
  return useQuery(getProtectionPolicyQuery(api));
};
