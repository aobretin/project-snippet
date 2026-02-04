import { UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { RiskScoreProfileApi } from 'api-gen/api';
import { ExtractedFirstArgument, ExtractedReturnType } from 'query';
import { useApi } from 'query/api';

export const useUpdateRiskScoreProfile = (): UseMutationResult<
  ExtractedReturnType<RiskScoreProfileApi['updateRiskScoreProfile']>,
  unknown,
  ExtractedFirstArgument<RiskScoreProfileApi['updateRiskScoreProfile']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<RiskScoreProfileApi['updateRiskScoreProfile']>
    ) => {
      const { data } = await api.riskScoreProfile.updateRiskScoreProfile(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getRiskScoreProfile'] });
    },
  });
};
