import { LoaderFunctionArgs } from 'react-router';
import { getProtectionRuleSetByIdQuery } from 'query/protectionRuleSets/queries';
import { getApi, getQueryClient } from 'router/utils';

export async function protectionRuleSetLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();

  const query = getProtectionRuleSetByIdQuery(params.protectionRuleSetId || '', api);

  return queryClient.fetchQuery(query);
}

export type ProtectionRuleSetLoaderReturnType = Awaited<ReturnType<typeof protectionRuleSetLoader>>;
