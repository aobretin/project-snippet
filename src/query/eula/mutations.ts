import { EulaControllerApi } from 'api-gen';
import { AuthContextProvider } from 'lib/useAuth';
import { ExtractedReturnType } from 'query';
import { useApi } from 'query/api';
import { useContext } from 'react';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

export const useAcceptEula = (): UseMutationResult<
  ExtractedReturnType<EulaControllerApi['acceptEula']>,
  unknown
> => {
  const api = useApi();
  const { authToken } = useContext(AuthContextProvider);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.eula.acceptEula(authToken as string);
      return data;
    },

    async onSuccess() {
      await queryClient.invalidateQueries({ queryKey: ['getStatusEula'] });
    },
  });
};

export const useDeclineEula = (): UseMutationResult<
  ExtractedReturnType<EulaControllerApi['declineEula']>,
  unknown
> => {
  const api = useApi();
  const { authToken } = useContext(AuthContextProvider);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.eula.declineEula(authToken as string);
      return data;
    },

    async onSuccess() {
      await queryClient.invalidateQueries({ queryKey: ['getStatusEula'] });
    },
  });
};
