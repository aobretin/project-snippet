import { useIntl } from 'react-intl';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';

export default function CassandraConnector() {
  const intl = useIntl();

  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-row gap-4">
        <FormInput
          label={intl.formatMessage(messages.host)}
          rules={{ required: intl.formatMessage(messages.hostRequiredError) }}
          name="host"
          required
        />
        <FormInput
          label={intl.formatMessage(messages.port)}
          rules={{ required: intl.formatMessage(messages.portRequiredError) }}
          name="port"
          required
        />
      </section>
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.usernameRequiredError) }}
          label={intl.formatMessage(messages.username)}
          name="username"
          required
        />
        <FormInput
          rules={{ required: intl.formatMessage(messages.passwordRequiredError) }}
          label={intl.formatMessage(messages.password)}
          name="password"
          type="password"
          required
        />
      </section>
      <section className="flex flex-row gap-4">
        <FormInput
          label={intl.formatMessage(messages.keyspace)}
          rules={{ required: intl.formatMessage(messages.keyspaceRequiredError) }}
          name="keyspace"
          required
        />
        <FormInput
          rules={{
            required: intl.formatMessage(messages.dbTableNameRequiredError),
            validate: (v: string) => {
              return (
                /^[a-zA-Z\d][\w#@]{0,127}$/.test(v) ||
                intl.formatMessage(messages.dbTableNameInvalidError)
              );
            },
          }}
          label={intl.formatMessage(messages.dbTable)}
          name="dbTable"
          required
        />
      </section>
      <FormInput label={intl.formatMessage(messages.whereClause)} name="whereClause" />
    </div>
  );
}
