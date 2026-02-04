import { useIntl } from 'react-intl';
import CsvOptions from '../CSV/CSVOptions';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import FileTypeSelector from '../FileTypeSelector';
import { useFormContext } from 'react-hook-form';
import { FileType } from 'api-gen/api';
import { getAzureBlobStorageUrl } from 'lib/connectors';
import Chip from 'components/Chip/Chip';

export default function AzureBlobStorageConnector() {
  const intl = useIntl();
  const { watch } = useFormContext();

  const [containerName, accountName, filePath, fileType] = watch([
    'containerName',
    'accountName',
    'filePath',
    'fileType',
  ]);

  const url = getAzureBlobStorageUrl(containerName, accountName, filePath);

  return (
    <div className="flex flex-col gap-4">
      <FormInput
        label={intl.formatMessage(messages.containerName)}
        name="containerName"
        rules={{ required: intl.formatMessage(messages.containerNameRequiredError) }}
        autoFocus
        required
      />
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.accountNameRequiredError) }}
          label={intl.formatMessage(messages.accountName)}
          name="accountName"
          required
        />
        <FormInput
          rules={{ required: intl.formatMessage(messages.accountSecretRequiredError) }}
          label={intl.formatMessage(messages.accountSecret)}
          name="accountSecret"
          required
        />
      </section>
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.filePathRequiredError) }}
          label={intl.formatMessage(messages.filePath)}
          name="filePath"
          required
        />
        <FileTypeSelector name="fileType" rules={{ required: true }} required />
      </section>
      <Chip value={url} size="L" normalCase flow />
      {fileType === FileType.Csv && <CsvOptions />}
    </div>
  );
}
