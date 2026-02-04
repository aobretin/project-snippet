import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TagAssignmentRuleApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { Api, useApi } from 'query/api';

export const getTagAssignmentRulesQuery = (
  params: ExtractedFirstArgument<TagAssignmentRuleApi['getTagAssignmentRules']>,
  api: Api
) => ({
  queryKey: ['getTagAssignmentRules', params],
  queryFn: async () =>
    api.tagAssignmentRules.getTagAssignmentRules({
      ...params,
      sortColumn: params.sortColumn || 'created',
    }),
});

export const useGetTagAssignmentRules = (
  params: ExtractedFirstArgument<TagAssignmentRuleApi['getTagAssignmentRules']>
): UseQueryResult<Awaited<ReturnType<TagAssignmentRuleApi['getTagAssignmentRules']>>> => {
  const api = useApi();
  return useQuery(getTagAssignmentRulesQuery(params, api));
};

export const getTagAssignmentRuleByIdQuery = (
  id: ExtractedFirstArgument<TagAssignmentRuleApi['getTagAssignmentRuleById']>['id'],
  api: Api
) => ({
  queryKey: ['getTagAssignmentRuleById', id],
  queryFn: async () =>
    api.tagAssignmentRules.getTagAssignmentRuleById({
      id,
    }),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const useGetTagAssignmentRuleById = ({
  id,
}: ExtractedFirstArgument<TagAssignmentRuleApi['getTagAssignmentRuleById']>): UseQueryResult<
  Awaited<ReturnType<TagAssignmentRuleApi['getTagAssignmentRuleById']>>
> => {
  const api = useApi();
  return useQuery(getTagAssignmentRuleByIdQuery(id, api));
};
