import { useIntl } from 'react-intl';
import CsvOptions from '../CSV/CSVOptions';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import FileTypeSelector from '../FileTypeSelector';
import { useFormContext } from 'react-hook-form';
import { FileType } from 'api-gen/api';
import Chip from 'components/Chip/Chip';
import { ProfileFormProps } from 'models/connectors';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

export default function AmazonS3ConnectionProfile({ profile }: ProfileFormProps) {
  const intl = useIntl();
  const { watch, register } = useFormContext();

  const [fileType] = watch(['fileType']);

  return (
    <div className="flex flex-col gap-4">
      <Chip size="L" flow normalCase value={profile?.details ?? NO_VALUE_PLACEHOLDER} />
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.filePathNameRequiredError) }}
          label={intl.formatMessage(messages.filePathName)}
          name="filePathName"
          required
        />
        <FileTypeSelector name="fileType" rules={{ required: true }} required />
      </section>
      <input {...register('profileId')} type="hidden" value={profile?._id} />
      {fileType === FileType.Csv && <CsvOptions />}
    </div>
  );
}
