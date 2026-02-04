import { LoaderFunctionArgs } from 'react-router';
import { getProtectionRuleByIdQuery } from 'query/protectionRules/queries';
import { getApi, getQueryClient } from 'router/utils';

export async function protectionRuleLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();
  const query = getProtectionRuleByIdQuery(params.protectionRuleId || '', api);

  return queryClient.fetchQuery(query);
}

export type ProtectionRuleLoaderReturnType = Awaited<ReturnType<typeof protectionRuleLoader>>;
