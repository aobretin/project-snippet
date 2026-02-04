// queries for protection rules
import { Api, useApi } from 'query/api';
import { ProtectionRulesApi } from 'api-gen';
import { ExtractedFirstArgument } from 'query';
import { InputSourceType } from 'api-gen/api';
import { UseQueryResult, useQuery } from '@tanstack/react-query';

export function getProtectionRulesQuery(api: Api) {
  return {
    queryKey: ['getProtectionRules'],
    queryFn: async () => {
      return api.protectionRules.getProtectionRules({ matchEmptyTagSets: true });
    },
  };
}

export function getMatchingRulesQuery(
  api: Api,
  variantTwinId: string,
  inputFieldName: string,
  inputFieldSourceType: InputSourceType
) {
  return {
    queryKey: ['getMatchingPolicies', variantTwinId, inputFieldName, inputFieldSourceType],
    queryFn: () =>
      api.protectionRules.getMatchingPolicies({
        variantTwinId,
        inputFieldName,
        inputFieldSourceType,
      }),
  };
}

export const getProtectionRuleByIdQuery = (
  id: ExtractedFirstArgument<ProtectionRulesApi['getProtectionRuleById']>['id'],
  api: Api
) => ({
  queryKey: ['getProtectionRuleById', id],
  queryFn: async () =>
    api.protectionRules.getProtectionRuleById({
      id,
    }),
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
});

export const getGetLinkableFieldsQuery = (
  config: ExtractedFirstArgument<ProtectionRulesApi['getLinkableFields']>,
  api: Api
) => ({
  queryKey: ['getLinkableFields', config],
  queryFn: async () => api.protectionRules.getLinkableFields(config),
  refetchOnWindowFocus: false,
});

export const useGetLinkableFields = (
  config: ExtractedFirstArgument<ProtectionRulesApi['getLinkableFields']>
): UseQueryResult<Awaited<ReturnType<ProtectionRulesApi['getLinkableFields']>>> => {
  const api = useApi();
  return useQuery(getGetLinkableFieldsQuery(config, api));
};
