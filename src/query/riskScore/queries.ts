import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { RiskScoreProfileApi } from 'api-gen/api';
import { Api, useApi } from 'query/api';

export const getRiskScoreQuery = (api: Api) => ({
  queryKey: ['getRiskScoreProfile'],
  queryFn: async () => api.riskScoreProfile.getRiskScoreProfile(),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});

export const useGetRiskScore = (): UseQueryResult<
  Awaited<ReturnType<RiskScoreProfileApi['getRiskScoreProfile']>>
> => {
  const api = useApi();

  return useQuery(getRiskScoreQuery(api));
};
