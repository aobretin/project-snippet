import { MetaDataApi } from 'api-gen';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ExtractedFirstArgument } from '../';
import { Api, useApi } from '../api';

export const getMetaDataQuery = (
  params: ExtractedFirstArgument<MetaDataApi['getMetaData']>,
  api: Api
) => ({
  queryKey: ['getMetaData', params],
  queryFn: async () => api.metaData.getMetaData(params),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetMetaData = (
  params: ExtractedFirstArgument<MetaDataApi['getMetaData']> = {}
): UseQueryResult<Awaited<ReturnType<MetaDataApi['getMetaData']>>> => {
  const api = useApi();
  return useQuery(getMetaDataQuery(params, api));
};
