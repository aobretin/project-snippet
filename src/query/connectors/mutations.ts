import { JdbcMetadataControllerApi } from 'api-gen/api';
import { ExtractedReturnType, ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useMutation } from '@tanstack/react-query';

export const useTestJDBCConnection = (): UseMutationResult<
  ExtractedReturnType<JdbcMetadataControllerApi['testConnection']>,
  unknown,
  ExtractedFirstArgument<JdbcMetadataControllerApi['testConnection']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<JdbcMetadataControllerApi['testConnection']>
    ) => {
      const { data } = await api.jdbc.testConnection(config);
      return data;
    },
  });
};

export const useTestJDBCWhereConnection = (): UseMutationResult<
  ExtractedReturnType<JdbcMetadataControllerApi['testWhereClause']>,
  unknown,
  ExtractedFirstArgument<JdbcMetadataControllerApi['testWhereClause']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<JdbcMetadataControllerApi['testWhereClause']>
    ) => {
      const { data } = await api.jdbc.testWhereClause(config);
      return data;
    },
  });
};
