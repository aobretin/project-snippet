import { ConnectionProfileFormProps, isAzureBlobStorageCredential } from './types';
import FormInput from 'components/form/FormInput';
import { useFormContext } from 'react-hook-form';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function AzureBlobStorageForm({ profile }: ConnectionProfileFormProps) {
  const intl = useIntl();
  const creds = isAzureBlobStorageCredential(profile.connectionProfileCredentials)
    ? profile.connectionProfileCredentials
    : { containerName: '', accountName: '', accountSecret: '' };

  const { getValues, reset } = useFormContext();

  const { containerName, accountName, accountSecret } = creds;

  useEffect(() => {
    reset({ ...getValues(), containerName, accountName, accountSecret });
  }, [getValues, reset, containerName, accountName, accountSecret]);

  return (
    <section className="w-2/3 flex flex-col gap-5 mt-5">
      <FormInput
        label={intl.formatMessage(messages.containerName)}
        name="containerName"
        defaultValue={containerName}
        required
        rules={{ required: intl.formatMessage(messages.containerNameRequired) }}
      />
      <section className="flex flex-row gap-5">
        <FormInput
          label={intl.formatMessage(messages.accountName)}
          name="accountName"
          defaultValue={accountName}
          required
          rules={{ required: intl.formatMessage(messages.accountNameRequired) }}
        />
        <FormInput
          label={intl.formatMessage(messages.accountSecret)}
          name="accountSecret"
          type="password"
          defaultValue={accountSecret}
          required
          rules={{ required: intl.formatMessage(messages.accountSecretRequired) }}
        />
      </section>
    </section>
  );
}
