import { JdbcConnectionType } from 'api-gen/api';
import { useNotifications } from 'lib/contexts/notifications';
import { JDBCFormValues } from 'models/connectors';
import { NotificationTypes } from 'models/notifications';
import { useTestJDBCConnection, useTestJDBCWhereConnection } from 'query/connectors/mutations';
import { useIntl } from 'react-intl';
import { messages } from './messages';
import { useCallback } from 'react';

type FormValuesWithoutSource = Omit<JDBCFormValues, 'source'>;

export default function useTestConnection({ profileId }: { profileId?: string } = {}): {
  handleTestConnection: (props: {
    formValues: FormValuesWithoutSource;
    callback?: () => void;
  }) => void;
  isLoading: boolean;
} {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const { mutateAsync: startTestConnection, isPending: isTestConnectionLoading } =
    useTestJDBCConnection();
  const { mutateAsync: startTestWhereConnection, isPending: isTestWhereConnectionLoading } =
    useTestJDBCWhereConnection();

  const handleWhereTestConnection = useCallback(
    async (formValues: FormValuesWithoutSource): Promise<boolean> => {
      if (!formValues.whereClause) return true;

      const testWhereResponse = await startTestWhereConnection({
        jdbcConnection: {
          user: formValues.username,
          url: formValues.jdbcUrl,
          password: formValues.password,
          type: JdbcConnectionType.Jdbc,
        },
        table: {
          dbSchema: formValues.schema as string,
          name: formValues.table,
        },
        whereClause: formValues.whereClause,
      });

      if (!testWhereResponse.success) {
        addNotification({
          message: intl.formatMessage(messages.whereClauseError),
          type: NotificationTypes.ERROR,
        });

        return false;
      }

      return true;
    },
    [addNotification, intl, startTestWhereConnection]
  );

  const handleTestConnection = useCallback(
    async ({
      formValues,
      callback,
    }: {
      formValues: FormValuesWithoutSource;
      callback?: () => void;
    }) => {
      const jdbcConnection = {
        user: formValues.username,
        url: formValues.jdbcUrl,
        password: formValues.password,
        type: JdbcConnectionType.Jdbc,
      };
      const dbSchema = formValues.schema as string;

      try {
        const testResponse = await startTestConnection({
          jdbcConnection,
          dbSchema,
        });

        if (!testResponse.success) {
          addNotification({
            message: intl.formatMessage(messages.testConnectionInvalidSchema),
            type: NotificationTypes.ERROR,
          });

          return;
        }

        const testWhereResponse = await handleWhereTestConnection(formValues);

        if (testWhereResponse) {
          addNotification({
            message: intl.formatMessage(messages.testConnectionSuccess),
            type: NotificationTypes.SUCCESS,
          });

          callback?.();
        }
      } catch (e) {
        addNotification({
          message: intl.formatMessage(messages.testConnectionError),
          type: NotificationTypes.ERROR,
        });
      }
    },
    [addNotification, handleWhereTestConnection, intl, startTestConnection]
  );

  const handleTestConnectionWithProfile = useCallback(
    async ({
      formValues,
      callback,
    }: {
      formValues: FormValuesWithoutSource;
      callback?: () => void;
    }) => {
      const dbSchema = formValues.schema as string;

      try {
        const testResponse = await startTestConnection({
          jdbcConnection: {
            connectionProfileId: profileId as string,
            type: JdbcConnectionType.ConnectionProfile,
          },
          dbSchema,
        });

        if (!testResponse.success) {
          addNotification({
            message: intl.formatMessage(messages.testConnectionInvalidSchema),
            type: NotificationTypes.ERROR,
          });

          return;
        }

        callback?.();
      } catch (e) {
        addNotification({
          message: intl.formatMessage(messages.testConnectionError),
          type: NotificationTypes.ERROR,
        });
      }
    },
    [addNotification, intl, profileId, startTestConnection]
  );

  return {
    handleTestConnection: profileId ? handleTestConnectionWithProfile : handleTestConnection,
    isLoading: isTestConnectionLoading || isTestWhereConnectionLoading,
  };
}
