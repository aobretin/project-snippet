import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { LicenseApi } from 'api-gen/api';
import { Api, useApi } from 'query/api';

export const getLicenseLimitsQuery = (api: Api) => ({
  queryKey: ['getLicenseLimits'],
  queryFn: async () => api.license.getLicenseLimits(),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});

export const useLicenseLimits = (): UseQueryResult<
  Awaited<ReturnType<LicenseApi['getLicenseLimits']>>
> => {
  const api = useApi();
  return useQuery(getLicenseLimitsQuery(api));
};

export const useGetLicenseInfoQuery = () => {
  const api = useApi();
  return useQuery(getLicenseInfoQuery(api));
};

export const getLicenseInfoQuery = (api: Api) => ({
  queryKey: ['getLicenseInfo'],
  queryFn: () => api.license.getLicenseInfo(),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});
