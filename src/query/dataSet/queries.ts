import { DataSetControllerApi } from 'api-gen/api';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ExtractedFirstArgument } from '../';
import { Api, useApi } from '../api';

export const previewDataSetInputQuery = (
  params: ExtractedFirstArgument<DataSetControllerApi['previewDataSetInput']>,
  api: Api
) => ({
  queryKey: ['previewDataSetInput', params],
  queryFn: async () => api.dataSet.previewDataSetInput(params),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const usePreviewDataSetInput = (
  params: ExtractedFirstArgument<DataSetControllerApi['previewDataSetInput']>
): UseQueryResult<Awaited<ReturnType<DataSetControllerApi['previewDataSetInput']>>> => {
  const api = useApi();
  return useQuery(previewDataSetInputQuery(params, api));
};

export const getDataSetsQuery = (
  params: ExtractedFirstArgument<DataSetControllerApi['getDataSets']>,
  api: Api
) => ({
  queryKey: ['getDataSets', params],
  queryFn: async () => api.dataSet.getDataSets(params),
});

export const useGetDataSets = (
  params: ExtractedFirstArgument<DataSetControllerApi['getDataSets']>
): UseQueryResult<Awaited<ReturnType<DataSetControllerApi['getDataSets']>>> => {
  const api = useApi();
  return useQuery(getDataSetsQuery(params, api));
};

export const getDataSetPreviewQuery = (
  params: ExtractedFirstArgument<DataSetControllerApi['previewDataSetInput']>,
  api: Api
) => ({
  queryKey: ['previewDataSetInput', params],
  queryFn: async () => api.dataSet.previewDataSetInput(params),
});

export const useDataSetPreview = (
  params: ExtractedFirstArgument<DataSetControllerApi['previewDataSetInput']>
): UseQueryResult<Awaited<ReturnType<DataSetControllerApi['previewDataSetInput']>>> => {
  const api = useApi();
  return useQuery(getDataSetPreviewQuery(params, api));
};
