import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AuditApi } from 'api-gen/api';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';
import { getQueryClient } from 'router/utils';

export const getAuditEventsQuery = (
  params: ExtractedFirstArgument<AuditApi['getAuditEvents']>,
  api: Api
) => ({
  queryKey: ['getAuditEvents', params],
  queryFn: async () => api.audit.getAuditEvents(params),
});

export function invalidateAuditEvents() {
  const client = getQueryClient();
  client.invalidateQueries({
    queryKey: ['getAuditEvents'],
  });
}

export const useGetAuditEvents = (
  params: ExtractedFirstArgument<AuditApi['getAuditEvents']> = {}
): UseQueryResult<Awaited<ReturnType<AuditApi['getAuditEvents']>>> => {
  const api = useApi();

  return useQuery(getAuditEventsQuery(params, api));
};

export const getAuditEventTypesQuery = (api: Api) => ({
  queryKey: ['getAuditEventTypes'],
  queryFn: async () => api.audit.getAuditEventTypes(),
  retry: false,
  refetchOnWindowFocus: false,
  staleTime: Infinity,
});

export const useGetAuditEventTypes = (): UseQueryResult<
  Awaited<ReturnType<AuditApi['getAuditEventTypes']>>
> => {
  const api = useApi();

  return useQuery(getAuditEventTypesQuery(api));
};
