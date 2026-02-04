import { LoaderFunctionArgs } from 'react-router';
import { getTagAssignmentRuleByIdQuery } from 'query/tagAssignmentRules/queries';
import { getApi, getQueryClient } from 'router/utils';

export async function tagAssignmentRuleLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();
  const query = getTagAssignmentRuleByIdQuery(params.tagAssignmentRuleId as string, api);

  return queryClient.fetchQuery(query);
}

export type TagAssignmentRuleLoaderReturnType = Awaited<ReturnType<typeof tagAssignmentRuleLoader>>;
