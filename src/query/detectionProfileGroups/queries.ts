import { SortOrder, DetectionGroupsApi } from 'api-gen/api';
import {
  InfiniteData,
  useInfiniteQuery,
  UseInfiniteQueryResult,
  useQuery,
  UseQueryResult,
} from '@tanstack/react-query';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getDetectionGroupByIdQuery = (
  id: ExtractedFirstArgument<DetectionGroupsApi['getDetectionGroupById']>['id'],
  api: Api
) => ({
  queryKey: ['getDetectionGroupById', id],
  queryFn: async () =>
    api.detectionGroups.getDetectionGroupById({
      id,
    }),
  enabled: !!id,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetDetectionGroupByIdQuery = (
  id: ExtractedFirstArgument<DetectionGroupsApi['getDetectionGroupById']>['id']
): UseQueryResult<Awaited<ReturnType<DetectionGroupsApi['getDetectionGroupById']>>> => {
  const api = useApi();
  return useQuery(getDetectionGroupByIdQuery(id, api));
};

export const getDetectionGroupsQuery = (
  params: ExtractedFirstArgument<DetectionGroupsApi['getAllDetectionGroups']>,
  api: Api
) => ({
  queryKey: ['getDetectionGroupById', params],
  queryFn: async () =>
    api.detectionGroups.getAllDetectionGroups({
      ...params,
      sortColumn: params.sortColumn || 'created',
    }),
});

export const useGetDetectionGroups = (
  params: ExtractedFirstArgument<DetectionGroupsApi['getAllDetectionGroups']>
): UseQueryResult<Awaited<ReturnType<DetectionGroupsApi['getAllDetectionGroups']>>> => {
  const api = useApi();
  return useQuery(getDetectionGroupsQuery(params, api));
};

export const useGetDetectionGroupsInfinite = (
  params: ExtractedFirstArgument<DetectionGroupsApi['getAllDetectionGroups']>
): UseInfiniteQueryResult<
  InfiniteData<Awaited<ReturnType<DetectionGroupsApi['getAllDetectionGroups']>>>
> => {
  const DEFAULT_ITEMS_PER_PAGE = 12;
  const api = useApi();
  return useInfiniteQuery({
    queryKey: ['getAllDetectionGroupsInfinite', params],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      return api.detectionGroups.getAllDetectionGroups({
        ...params,
        numberOfItems: params.numberOfItems || DEFAULT_ITEMS_PER_PAGE,
        pageNumber: pageParam,
        sortColumn: params.sortColumn || 'created',
        sortOrder: params.sortOrder || SortOrder.Descending,
      });
    },
    getNextPageParam: (lastPage, pages) => {
      const count = lastPage?.data.totalElements;
      const totalPages = Math.ceil(count / (params.numberOfItems || DEFAULT_ITEMS_PER_PAGE));
      const currentPage = pages.length;
      return currentPage < totalPages ? currentPage + 1 : undefined;
    },
  });
};
