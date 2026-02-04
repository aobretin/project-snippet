import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { UsageReportApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getUsageReportQuery = (
  api: Api,
  params: ExtractedFirstArgument<UsageReportApi['getUsageReport']>
) => ({
  queryKey: ['getUsageReport', params],
  queryFn: async () => api.usageReport.getUsageReport(params),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});

export const useGetUsageReport = (
  params: ExtractedFirstArgument<UsageReportApi['getUsageReport']>
): UseQueryResult<Awaited<ReturnType<UsageReportApi['getUsageReport']>>> => {
  const api = useApi();

  return useQuery(getUsageReportQuery(api, params));
};
