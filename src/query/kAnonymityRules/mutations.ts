import { KAnonymityRulesApi } from 'api-gen/api';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useUpdateKAnonymityRule = (): UseMutationResult<
  ExtractedReturnType<KAnonymityRulesApi['updateKAnonymityRule']>,
  unknown,
  ExtractedFirstArgument<KAnonymityRulesApi['updateKAnonymityRule']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<KAnonymityRulesApi['updateKAnonymityRule']>
    ) => {
      const { data } = await api.kAnonymityRules.updateKAnonymityRule(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getKAnonymityRule'] });
    },
  });
};
