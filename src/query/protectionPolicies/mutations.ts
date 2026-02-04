import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { PolicyApi } from 'api-gen/api';
import { ExtractedFirstArgument, ExtractedReturnType } from 'query';
import { useApi } from 'query/api';
import { useRevalidator } from 'react-router';

export const useUpdateProtectionPolicies = (): UseMutationResult<
  ExtractedReturnType<PolicyApi['updatePolicy']>,
  unknown,
  ExtractedFirstArgument<PolicyApi['updatePolicy']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<PolicyApi['updatePolicy']>) => {
      const { data } = await api.protectionPolicy.updatePolicy(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getPolicy'] });
      revalidate();
    },
  });
};
