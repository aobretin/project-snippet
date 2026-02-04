import { TagAssignmentRuleApi } from 'api-gen';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useCreateTagAssignmentRule = (): UseMutationResult<
  ExtractedReturnType<TagAssignmentRuleApi['addTagAssignmentRule']>,
  unknown,
  ExtractedFirstArgument<TagAssignmentRuleApi['addTagAssignmentRule']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<TagAssignmentRuleApi['addTagAssignmentRule']>
    ) => {
      const { data } = await api.tagAssignmentRules.addTagAssignmentRule(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getTagAssignmentRules'] });
      queryClient.invalidateQueries({ queryKey: ['getTagAssignmentRuleById'] });
    },
  });
};

export const useUpdateTagAssignmentRule = (): UseMutationResult<
  ExtractedReturnType<TagAssignmentRuleApi['replaceTagAssignmentRule']>,
  unknown,
  ExtractedFirstArgument<TagAssignmentRuleApi['replaceTagAssignmentRule']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<TagAssignmentRuleApi['replaceTagAssignmentRule']>
    ) => {
      const { data } = await api.tagAssignmentRules.replaceTagAssignmentRule(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getTagAssignmentRules'] });
      queryClient.invalidateQueries({ queryKey: ['getTagAssignmentRuleById'] });
    },
  });
};

export const useDeleteTagAssignmentRule = (): UseMutationResult<
  ExtractedReturnType<TagAssignmentRuleApi['deleteTagAssignmentRule']>,
  unknown,
  ExtractedFirstArgument<TagAssignmentRuleApi['deleteTagAssignmentRule']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<TagAssignmentRuleApi['deleteTagAssignmentRule']>
    ) => {
      const { data } = await api.tagAssignmentRules.deleteTagAssignmentRule(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getTagAssignmentRules'] });
      queryClient.invalidateQueries({ queryKey: ['getTagAssignmentRuleById'] });
    },
  });
};
