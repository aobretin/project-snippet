import { FormattedMessage, useIntl } from 'react-intl';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import { useFormContext } from 'react-hook-form';
import Button from 'components/Button/Button';
import useTestConnection from './useTestConnection';
import { ProfileFormProps } from 'models/connectors';
import Chip from 'components/Chip/Chip';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

export default function JDBCConnectionProfile({
  includeWhereClause,
  profile,
}: ProfileFormProps & { includeWhereClause?: boolean }) {
  const intl = useIntl();
  const { handleTestConnection, isLoading } = useTestConnection({ profileId: profile?._id });
  const { getValues, formState, register } = useFormContext();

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
      <Chip size="L" flow normalCase value={profile?.details ?? NO_VALUE_PLACEHOLDER} />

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
      <input {...register('profileId')} type="hidden" value={profile?._id} />
      <div>
        <Button onClick={triggerTestConnection} isLoading={isLoading} disabled={!isValid}>
          <FormattedMessage {...messages.testConnectionButton} />
        </Button>
      </div>
    </div>
  );
}
