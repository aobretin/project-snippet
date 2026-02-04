import { useIntl } from 'react-intl';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { ProfileFormProps } from 'models/connectors';
import { useFormContext } from 'react-hook-form';
import Chip from 'components/Chip/Chip';

export default function CassandraConnectionProfile({ profile }: ProfileFormProps) {
  const intl = useIntl();
  const { register } = useFormContext();

  return (
    <div className="flex flex-col gap-4">
      <Chip size="L" flow normalCase value={profile?.details ?? NO_VALUE_PLACEHOLDER} />

      <section className="flex flex-row gap-4">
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
        <FormInput label={intl.formatMessage(messages.whereClause)} name="whereClause" />
      </section>
      <input {...register('profileId')} type="hidden" value={profile?._id} />
    </div>
  );
}
