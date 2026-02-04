import { FormattedMessage, useIntl } from 'react-intl';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import { useFormContext } from 'react-hook-form';
import Button from 'components/Button/Button';
import useTestConnection from './useTestConnection';
import { JDBCFormValues } from 'models/connectors';

export default function JDBCConnector({ includeWhereClause }: { includeWhereClause?: boolean }) {
  const intl = useIntl();
  const { handleTestConnection, isLoading } = useTestConnection();
  const { getValues, formState } = useFormContext<JDBCFormValues>();

  const { isValid } = formState;

  const triggerTestConnection = () => {
    const [jdbcUrl, username, password, schema, table, whereClause] = getValues([
      'jdbcUrl',
      'username',
      'password',
      'schema',
      'table',
      'whereClause',
    ]);

    handleTestConnection({
      formValues: {
        jdbcUrl,
        username,
        password,
        schema,
        table,
        whereClause,
      },
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <FormInput
        label={intl.formatMessage(messages.jdbcUrl)}
        name="jdbcUrl"
        rules={{ required: intl.formatMessage(messages.jdbcUrlRequiredError) }}
        autoFocus
        required
      />
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.jdbcUsernameRequiredError) }}
          label={intl.formatMessage(messages.username)}
          name="username"
          required
        />
        <FormInput
          rules={{ required: intl.formatMessage(messages.jdbcPasswordRequiredError) }}
          label={intl.formatMessage(messages.password)}
          name="password"
          type="password"
          required
        />
      </section>
      <section className="flex flex-row gap-4">
        <FormInput label={intl.formatMessage(messages.schema)} name="schema" />
        <FormInput
          rules={{
            required: intl.formatMessage(messages.jdbcTableNameRequiredError),
            validate: (v: string) => {
              return (
                /^[a-zA-Z\d][\w#@]{0,127}$/.test(v) ||
                intl.formatMessage(messages.jdbcTableNameInvalidError)
              );
            },
          }}
          label={intl.formatMessage(messages.table)}
          name="table"
          required
        />
      </section>
      {includeWhereClause && (
        <FormInput label={intl.formatMessage(messages.whereClause)} name="whereClause" />
      )}
      <div>
        <Button onClick={triggerTestConnection} isLoading={isLoading} disabled={!isValid}>
          <FormattedMessage {...messages.testConnectionButton} />
        </Button>
      </div>
    </div>
  );
}
