import { RiskScoreCalculationRequest, VariantTwinsApi } from 'api-gen/api';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';
import { UseQueryResult, useQuery } from '@tanstack/react-query';

interface UseGetVariantTwinsByIdParams
  extends ExtractedFirstArgument<VariantTwinsApi['getVariantTwinById']> {
  refetchInterval?: number;
}

export const getVariantTwinsQuery = (
  params: ExtractedFirstArgument<VariantTwinsApi['getVariantTwin']>,
  api: Api
) => ({
  queryKey: ['getVariantTwins', params],
  queryFn: async () => api.variantTwins.getVariantTwin(params),
});

export const getVariantTwinByIdQuery = (
  id: ExtractedFirstArgument<VariantTwinsApi['getVariantTwinById']>['id'],
  api: Api,
  refetchInterval = 0
) => ({
  queryKey: ['getVariantTwinById', id],
  queryFn: async () => api.variantTwins.getVariantTwinById({ id }),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
  refetchInterval,
});

export const getVariantTwinRiskScoreQuery = (api: Api, params: RiskScoreCalculationRequest) => ({
  queryKey: ['getVariantTwinRiskScore', JSON.stringify(params)],
  queryFn: () => api.riskScoreProfile.calculateRiskScore(params),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetVariantTwins = (
  params: ExtractedFirstArgument<VariantTwinsApi['getVariantTwin']>
): UseQueryResult<Awaited<ReturnType<VariantTwinsApi['getVariantTwin']>>> => {
  const api = useApi();
  return useQuery(getVariantTwinsQuery(params, api));
};

export const useGetVariantTwinById = ({
  id,
  refetchInterval,
}: UseGetVariantTwinsByIdParams): UseQueryResult<
  Awaited<ReturnType<VariantTwinsApi['getVariantTwinById']>>
> => {
  const api = useApi();
  return useQuery(getVariantTwinByIdQuery(id, api, refetchInterval));
};

export const getVariantTwinResultOutputPreviewQuery = (
  id: ExtractedFirstArgument<VariantTwinsApi['getVariantTwinById']>['id'],
  api: Api
) => ({
  queryKey: ['previewOutputRecords', id],
  queryFn: async () => api.variantTwins.previewOutputRecords({ id }),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetVariantTwinResultOutputPreview = (
  id: ExtractedFirstArgument<VariantTwinsApi['getVariantTwinById']>['id']
): UseQueryResult<Awaited<ReturnType<VariantTwinsApi['previewOutputRecords']>>> => {
  const api = useApi();
  return useQuery(getVariantTwinResultOutputPreviewQuery(id, api));
};

export const getVariantTwinUnprocessedOutputPreviewQuery = (
  id: ExtractedFirstArgument<VariantTwinsApi['getVariantTwinById']>['id'],
  api: Api
) => ({
  queryKey: ['previewUnprocessedOutput', id],
  queryFn: async () => api.variantTwins.previewUnprocessedOutput({ id }),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetVariantTwinUnprocessedOutputPreview = (
  id: ExtractedFirstArgument<VariantTwinsApi['getVariantTwinById']>['id']
): UseQueryResult<Awaited<ReturnType<VariantTwinsApi['previewUnprocessedOutput']>>> => {
  const api = useApi();
  return useQuery(getVariantTwinUnprocessedOutputPreviewQuery(id, api));
};

export const getVariantTwinExportsQuery = (
  id: ExtractedFirstArgument<VariantTwinsApi['getExportTasks']>['id'],
  api: Api
) => ({
  queryKey: ['getExportTasks', id],
  queryFn: async () => api.variantTwins.getExportTasks({ id }),
});

export const useGetVariantTwinExports = (
  id: ExtractedFirstArgument<VariantTwinsApi['getExportTasks']>['id']
): UseQueryResult<Awaited<ReturnType<VariantTwinsApi['getExportTasks']>>> => {
  const api = useApi();
  return useQuery(getVariantTwinExportsQuery(id, api));
};

export const getVariantSimulateTablePreviewQuery = (
  config: ExtractedFirstArgument<VariantTwinsApi['previewTableOutputRecords']>,
  api: Api
) => ({
  queryKey: ['previewTableOutputRecords', config],
  queryFn: async () => api.variantTwins.previewTableOutputRecords(config),
});

export const useGetVariantSimulateTablePreview = (
  config: ExtractedFirstArgument<VariantTwinsApi['previewTableOutputRecords']>
): UseQueryResult<Awaited<ReturnType<VariantTwinsApi['previewTableOutputRecords']>>> => {
  const api = useApi();
  return useQuery(getVariantSimulateTablePreviewQuery(config, api));
};
