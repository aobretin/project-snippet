import { ProjectsApi } from 'api-gen';
import { SortOrder } from 'api-gen/api';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';
import {
  InfiniteData,
  UseInfiniteQueryResult,
  UseQueryResult,
  useInfiniteQuery,
  useQuery,
} from '@tanstack/react-query';

export const getProjectByIdQuery = (
  id: ExtractedFirstArgument<ProjectsApi['getProjectById']>['id'],
  api: Api
) => ({
  queryKey: ['getProjectById', id],
  queryFn: async () =>
    api.projects.getProjectById({
      id,
    }),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const getProjectsQuery = (
  params: ExtractedFirstArgument<ProjectsApi['getProjects']>,
  api: Api
) => ({
  queryKey: ['getProjectById', params],
  queryFn: async () =>
    api.projects.getProjects({ ...params, sortColumn: params.sortColumn || 'created' }),
});

export const useGetProjectById = ({
  id,
}: ExtractedFirstArgument<ProjectsApi['getProjectById']>): UseQueryResult<
  Awaited<ReturnType<ProjectsApi['getProjectById']>>
> => {
  const api = useApi();
  return useQuery(getProjectByIdQuery(id, api));
};

export const useGetProjects = (
  params: ExtractedFirstArgument<ProjectsApi['getProjects']>
): UseQueryResult<Awaited<ReturnType<ProjectsApi['getProjects']>>> => {
  const api = useApi();
  return useQuery(getProjectsQuery(params, api));
};

export const useGetProjectsInfinite = (
  params: ExtractedFirstArgument<ProjectsApi['getProjects']>
): UseInfiniteQueryResult<InfiniteData<Awaited<ReturnType<ProjectsApi['getProjects']>>>> => {
  const DEFAULT_ITEMS_PER_PAGE = 8; // TODO: read from settings
  const api = useApi();
  return useInfiniteQuery({
    queryKey: ['getProjectsInfinite', params],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      return api.projects.getProjects({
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
