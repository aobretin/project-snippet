import { ConnectionProfileFormProps, isCassandraCredential } from './types';
import FormInput from 'components/form/FormInput';
import { useFormContext } from 'react-hook-form';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function CassandraForm({ profile }: ConnectionProfileFormProps) {
  const intl = useIntl();
  const creds = isCassandraCredential(profile.connectionProfileCredentials)
    ? profile.connectionProfileCredentials
    : { host: '', port: '', keyspace: '', userName: '', password: '' };
  const { host, port, keyspace, userName, password } = creds;

  const { getValues, reset } = useFormContext();

  useEffect(() => {
    reset({ ...getValues(), host, port, keyspace, userName, password });
  }, [getValues, reset, host, port, keyspace, userName, password]);

  return (
    <section className="w-2/3 flex flex-col gap-5 mt-5">
      <section className="flex flex-row gap-5">
        <FormInput
          label={intl.formatMessage(messages.host)}
          name="host"
          defaultValue={host}
          required
          rules={{ required: intl.formatMessage(messages.hostRequired) }}
        />
        <FormInput
          label={intl.formatMessage(messages.port)}
          name="port"
          defaultValue={port}
          required
          rules={{ required: intl.formatMessage(messages.portRequired) }}
        />
      </section>
      <section className="flex flex-row gap-5">
        <FormInput
          label={intl.formatMessage(messages.username)}
          name="userName"
          defaultValue={userName}
          required
          rules={{ required: intl.formatMessage(messages.usernameRequired) }}
        />
        <FormInput
          label={intl.formatMessage(messages.password)}
          name="password"
          type="password"
          defaultValue={password}
          required
          rules={{ required: intl.formatMessage(messages.passwordRequired) }}
        />
      </section>
      <FormInput
        label={intl.formatMessage(messages.keyspace)}
        name="keyspace"
        defaultValue={keyspace}
        required
        rules={{ required: intl.formatMessage(messages.keyspaceRequired) }}
      />
    </section>
  );
}
