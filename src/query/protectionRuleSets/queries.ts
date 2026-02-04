import { SortOrder, ProtectionRuleSetsApi } from 'api-gen/api';
import {
  InfiniteData,
  useInfiniteQuery,
  UseInfiniteQueryResult,
  useQuery,
  UseQueryResult,
} from '@tanstack/react-query';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getProtectionRuleSetByIdQuery = (
  id: ExtractedFirstArgument<ProtectionRuleSetsApi['getProtectionRuleSetById']>['id'],
  api: Api
) => ({
  queryKey: ['getProtectionRuleSetById', id],
  queryFn: async () =>
    api.protectionRuleSets.getProtectionRuleSetById({
      id,
    }),
  enabled: !!id,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetProtectionRuleSetByIdQuery = (
  id: ExtractedFirstArgument<ProtectionRuleSetsApi['getProtectionRuleSetById']>['id']
): UseQueryResult<Awaited<ReturnType<ProtectionRuleSetsApi['getProtectionRuleSetById']>>> => {
  const api = useApi();
  return useQuery(getProtectionRuleSetByIdQuery(id, api));
};

export const getProtectionRuleSetsQuery = (
  params: ExtractedFirstArgument<ProtectionRuleSetsApi['getProtectionRuleSets']>,
  api: Api
) => ({
  queryKey: ['getProtectionRuleById', params],
  queryFn: async () =>
    api.protectionRuleSets.getProtectionRuleSets({
      ...params,
      sortColumn: params.sortColumn || 'created',
    }),
});

export const useGetProtectionRuleSets = (
  params: ExtractedFirstArgument<ProtectionRuleSetsApi['getProtectionRuleSets']>
): UseQueryResult<Awaited<ReturnType<ProtectionRuleSetsApi['getProtectionRuleSets']>>> => {
  const api = useApi();
  return useQuery(getProtectionRuleSetsQuery(params, api));
};

export const useGetProtectionRuleSetsInfinite = (
  params: ExtractedFirstArgument<ProtectionRuleSetsApi['getProtectionRuleSets']>
): UseInfiniteQueryResult<
  InfiniteData<Awaited<ReturnType<ProtectionRuleSetsApi['getProtectionRuleSets']>>>
> => {
  const DEFAULT_ITEMS_PER_PAGE = 12;
  const api = useApi();
  return useInfiniteQuery({
    queryKey: ['getProtectionRuleSetsInfinite', params],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      return api.protectionRuleSets.getProtectionRuleSets({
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
