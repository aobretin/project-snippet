// queries for k-anonymity rules
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { KAnonymityRulesApi } from 'api-gen/api';
import { Api, useApi } from 'query/api';

export function getKAnonymityRuleQuery(api: Api) {
  return {
    queryKey: ['getKAnonymityRule'],
    queryFn: async () => {
      return api.kAnonymityRules.getKAnonymityRule({});
    },
  };
}

export const useGetKAnonymityRuleQuery = (): UseQueryResult<
  Awaited<ReturnType<KAnonymityRulesApi['getKAnonymityRule']>>
> => {
  const api = useApi();
  return useQuery(getKAnonymityRuleQuery(api));
};
