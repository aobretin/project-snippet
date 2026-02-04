import { SortOrder, ClassificationSetsApi } from 'api-gen/api';
import {
  InfiniteData,
  useInfiniteQuery,
  UseInfiniteQueryResult,
  useQuery,
  UseQueryResult,
} from '@tanstack/react-query';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getClassificationProfileSetByIdQuery = (
  id: ExtractedFirstArgument<ClassificationSetsApi['getClassificationSetById']>['id'],
  api: Api
) => ({
  queryKey: ['getClassificationSetById', id],
  queryFn: async () =>
    api.classificationProfileSets.getClassificationSetById({
      id,
    }),
  enabled: !!id,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetClassificationProfileSetByIdQuery = (
  id: ExtractedFirstArgument<ClassificationSetsApi['getClassificationSetById']>['id']
): UseQueryResult<Awaited<ReturnType<ClassificationSetsApi['getClassificationSetById']>>> => {
  const api = useApi();
  return useQuery(getClassificationProfileSetByIdQuery(id, api));
};

export const getClassificationProfileSetsQuery = (
  params: ExtractedFirstArgument<ClassificationSetsApi['getAllClassificationSets']>,
  api: Api
) => ({
  queryKey: ['getClassificationProfileById', params],
  queryFn: async () => {
    return api.classificationProfileSets.getAllClassificationSets({
      ...params,
      sortColumn: params.sortColumn || 'created',
    });
  },
});

export const useGetClassificationProfileSets = (
  params: ExtractedFirstArgument<ClassificationSetsApi['getAllClassificationSets']>
): UseQueryResult<Awaited<ReturnType<ClassificationSetsApi['getAllClassificationSets']>>> => {
  const api = useApi();
  return useQuery(getClassificationProfileSetsQuery(params, api));
};

export const useGetClassificationProfileSetsInfinite = (
  params: ExtractedFirstArgument<ClassificationSetsApi['getAllClassificationSets']>
): UseInfiniteQueryResult<
  InfiniteData<Awaited<ReturnType<ClassificationSetsApi['getAllClassificationSets']>>>
> => {
  const DEFAULT_ITEMS_PER_PAGE = 12;
  const api = useApi();
  return useInfiniteQuery({
    queryKey: ['getClassificationSetsInfinite', params],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      return api.classificationProfileSets.getAllClassificationSets({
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
