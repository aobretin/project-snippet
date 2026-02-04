import { getProtectionRulesQuery } from 'query/protectionRules/queries';
import { getApi, getQueryClient } from 'router/utils';

export function createProtectionRuleLoader() {
  const api = getApi();
  const client = getQueryClient();
  const query = getProtectionRulesQuery(api);
  return client.fetchQuery(query);
}

export type CreateProtectionRuleLoaderReturnType = Awaited<
  ReturnType<typeof createProtectionRuleLoader>
>;
