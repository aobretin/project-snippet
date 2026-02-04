import { ConnectionProfileFormProps, isJDBCCredential } from './types';
import FormInput from 'components/form/FormInput';
import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function JDBCForm({ profile }: ConnectionProfileFormProps) {
  const intl = useIntl();
  const { reset, getValues } = useFormContext();
  const creds = isJDBCCredential(profile.connectionProfileCredentials)
    ? profile.connectionProfileCredentials
    : { url: '', userName: '', password: '' };

  const { url, userName, password } = creds;

  useEffect(() => {
    reset({ ...getValues(), url, userName, password });
  }, [url, userName, password, getValues, reset]);

  return (
    <section className="w-2/3 flex flex-col gap-5 mt-5">
      <FormInput
        label={intl.formatMessage(messages.jdbcUrl)}
        name="url"
        defaultValue={url}
        required
        rules={{ required: intl.formatMessage(messages.jdbcUrlRequired) }}
      />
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
    </section>
  );
}
