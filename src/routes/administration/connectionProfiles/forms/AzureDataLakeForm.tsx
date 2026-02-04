import { ConnectionProfileFormProps, isAzureDataLakeCredential } from './types';
import FormInput from 'components/form/FormInput';
import { useFormContext } from 'react-hook-form';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function AzureDataLakeForm({ profile }: ConnectionProfileFormProps) {
  const intl = useIntl();
  const creds = isAzureDataLakeCredential(profile.connectionProfileCredentials)
    ? profile.connectionProfileCredentials
    : { accountName: '', accessKey: '', containerName: '' };
  const { accountName, accessKey, containerName } = creds;

  const { getValues, reset } = useFormContext();

  useEffect(() => {
    reset({ ...getValues(), accountName, accessKey, containerName });
  }, [getValues, reset, accountName, accessKey, containerName]);

  return (
    <section className="w-2/3 flex flex-col gap-5 mt-5">
      <section className="flex flex-row gap-5">
        <FormInput
          label={intl.formatMessage(messages.accountName)}
          name="accountName"
          defaultValue={accountName}
          required
          rules={{ required: intl.formatMessage(messages.accountNameRequired) }}
        />
        <FormInput
          label={intl.formatMessage(messages.accessKey)}
          name="accessKey"
          type="password"
          defaultValue={accessKey}
          required
          rules={{ required: intl.formatMessage(messages.accessKeyRequired) }}
        />
      </section>
      <FormInput
        label={intl.formatMessage(messages.containerName)}
        name="containerName"
        defaultValue={containerName}
        required
        rules={{ required: intl.formatMessage(messages.containerNameRequired) }}
      />
    </section>
  );
}
