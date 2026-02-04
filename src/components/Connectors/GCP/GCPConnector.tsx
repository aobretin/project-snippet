import { useIntl } from 'react-intl';
import CsvOptions from '../CSV/CSVOptions';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import FileTypeSelector from '../FileTypeSelector';
import { useFormContext } from 'react-hook-form';
import { FileType } from 'api-gen/api';
import { getGCPUrl } from 'lib/connectors';
import Chip from 'components/Chip/Chip';

export default function GCPConnector() {
  const intl = useIntl();
  const { watch } = useFormContext();

  const [fileType, bucketName, filePathName] = watch(['fileType', 'bucketName', 'filePathName']);
  const url = getGCPUrl(bucketName, filePathName);

  return (
    <div className="flex flex-col gap-4">
      <FormInput
        label={intl.formatMessage(messages.bucketName)}
        name="bucketName"
        rules={{ required: intl.formatMessage(messages.bucketNameRequiredError) }}
        autoFocus
        required
      />
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.filePathNameRequiredError) }}
          label={intl.formatMessage(messages.filePathName)}
          name="filePathName"
          required
        />
        <FileTypeSelector name="fileType" rules={{ required: true }} required />
      </section>
      <Chip value={url} size="L" normalCase flow />
      {fileType === FileType.Csv && <CsvOptions />}
    </div>
  );
}
