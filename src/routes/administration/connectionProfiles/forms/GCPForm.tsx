import { ConnectionProfileFormProps, isGCPCredential } from './types';
import FormInput from 'components/form/FormInput';
import { useFormContext } from 'react-hook-form';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function GCPForm({ profile }: ConnectionProfileFormProps) {
  const intl = useIntl();
  const creds = isGCPCredential(profile.connectionProfileCredentials)
    ? profile.connectionProfileCredentials
    : { bucketName: '' };
  const { bucketName } = creds;

  const { getValues, reset } = useFormContext();

  useEffect(() => {
    reset({ ...getValues(), bucketName });
  }, [getValues, reset, bucketName]);

  return (
    <section className="w-2/3 flex flex-col gap-5 mt-5">
      <FormInput
        label={intl.formatMessage(messages.bucketName)}
        name="bucketName"
        defaultValue={bucketName}
        required
        rules={{ required: intl.formatMessage(messages.bucketNameRequired) }}
      />
    </section>
  );
}
