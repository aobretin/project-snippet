import { ConnectionProfileFormProps, isS3Credential } from './types';
import FormInput from 'components/form/FormInput';
import { useFormContext } from 'react-hook-form';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function S3Form({ profile }: ConnectionProfileFormProps) {
  const intl = useIntl();
  const creds = isS3Credential(profile.connectionProfileCredentials)
    ? profile.connectionProfileCredentials
    : { bucketName: '', accessKey: '', secretKey: '' };
  const { bucketName, accessKey, secretKey } = creds;

  const { getValues, reset } = useFormContext();

  useEffect(() => {
    reset({ ...getValues(), bucketName, accessKey, secretKey });
  }, [getValues, reset, bucketName, accessKey, secretKey]);

  return (
    <section className="w-2/3 flex flex-col gap-5 mt-5">
      <FormInput
        label={intl.formatMessage(messages.bucketName)}
        name="bucketName"
        defaultValue={creds.bucketName}
        required
        rules={{ required: intl.formatMessage(messages.bucketNameRequired) }}
      />
      <section className="flex flex-row gap-5">
        <FormInput
          label={intl.formatMessage(messages.accessKey)}
          name="accessKey"
          defaultValue={creds.accessKey}
          required
          rules={{ required: intl.formatMessage(messages.accessKeyRequired) }}
        />
        <FormInput
          label={intl.formatMessage(messages.secretKey)}
          name="secretKey"
          type="password"
          defaultValue={creds.secretKey}
          required
          rules={{ required: intl.formatMessage(messages.secretKeyRequired) }}
        />
      </section>
    </section>
  );
}
