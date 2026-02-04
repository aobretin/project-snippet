import { ProtectionRuleSetsApi } from 'api-gen';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useCreateProtectionRuleSet = (): UseMutationResult<
  ExtractedReturnType<ProtectionRuleSetsApi['addProtectionRuleSet']>,
  unknown,
  ExtractedFirstArgument<ProtectionRuleSetsApi['addProtectionRuleSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ProtectionRuleSetsApi['addProtectionRuleSet']>
    ) => {
      const { data } = await api.protectionRuleSets.addProtectionRuleSet(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getProtectionRuleSets', 'getProtectionRuleSetsInfinite'],
      });
    },
  });
};

export const useEditProtectionRuleSet = (): UseMutationResult<
  ExtractedReturnType<ProtectionRuleSetsApi['updateProtectionRuleSet']>,
  unknown,
  ExtractedFirstArgument<ProtectionRuleSetsApi['updateProtectionRuleSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ProtectionRuleSetsApi['updateProtectionRuleSet']>
    ) => {
      const { data } = await api.protectionRuleSets.updateProtectionRuleSet(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['getProtectionRuleSetById'],
      });
    },
  });
};

export const useDeleteProtectionRuleSet = (): UseMutationResult<
  ExtractedReturnType<ProtectionRuleSetsApi['deleteProtectionRuleSet']>,
  unknown,
  ExtractedFirstArgument<ProtectionRuleSetsApi['deleteProtectionRuleSet']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<ProtectionRuleSetsApi['deleteProtectionRuleSet']>
    ) => {
      const { data } = await api.protectionRuleSets.deleteProtectionRuleSet(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getProtectionRuleSets'] });
      queryClient.invalidateQueries({ queryKey: ['getProtectionRuleSetById'] });
    },
  });
};
