import { getApi, getQueryClient } from 'router/utils';
import { getProtectionPolicyQuery } from 'query/protectionPolicies/queries';

export async function protectionPolicyLoader() {
  const api = getApi();
  const queryClient = getQueryClient();

  const query = getProtectionPolicyQuery(api);

  return queryClient.fetchQuery(query);
}

export type ProtectionPolicyLoaderReturnType = Awaited<ReturnType<typeof protectionPolicyLoader>>;
