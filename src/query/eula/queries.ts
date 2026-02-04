import { EulaControllerApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';
import { UseQueryResult, useQuery } from '@tanstack/react-query';

export const getLatestEulaQuery = (api: Api) => ({
  queryKey: ['getLatestEula'],
  queryFn: async () => api.eula.getLatest(),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const getStatusEulaQuery = (
  params: ExtractedFirstArgument<EulaControllerApi['getStatus']>,
  api: Api
) => ({
  queryKey: ['getStatusEula', params],
  queryFn: async () => api.eula.getStatus(params),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetLatestEula = (): UseQueryResult<
  Awaited<ReturnType<EulaControllerApi['getLatest']>>
> => {
  const api = useApi();
  return useQuery(getLatestEulaQuery(api));
};

export const useStatusEula = (
  params: ExtractedFirstArgument<EulaControllerApi['getStatus']>
): UseQueryResult<Awaited<ReturnType<EulaControllerApi['getStatus']>>> => {
  const api = useApi();
  return useQuery(getStatusEulaQuery(params, api));
};
