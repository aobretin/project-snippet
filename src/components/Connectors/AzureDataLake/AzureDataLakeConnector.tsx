import { useIntl } from 'react-intl';
import CsvOptions from '../CSV/CSVOptions';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import FileTypeSelector from '../FileTypeSelector';
import { useFormContext } from 'react-hook-form';
import { FileType } from 'api-gen/api';
import { getAzureDataLakeUrl } from 'lib/connectors';
import Chip from 'components/Chip/Chip';

export default function AzureDataLakeConnector() {
  const intl = useIntl();
  const { watch } = useFormContext();

  const [accountName, containerName, fileName, fileType] = watch([
    'accountName',
    'containerName',
    'fileName',
    'fileType',
  ]);
  const url = getAzureDataLakeUrl(containerName, accountName, fileName);

  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-row gap-4">
        <FormInput
          label={intl.formatMessage(messages.accountName)}
          name="accountName"
          rules={{ required: intl.formatMessage(messages.accountNameRequiredError) }}
          autoFocus
          required
        />
        <FormInput
          label={intl.formatMessage(messages.accessKey)}
          name="accessKey"
          rules={{ required: intl.formatMessage(messages.accessKeyRequiredError) }}
          required
        />
      </section>
      <section className="flex flex-row gap-4">
        <FormInput
          rules={{ required: intl.formatMessage(messages.containerNameRequiredError) }}
          label={intl.formatMessage(messages.containerName)}
          name="containerName"
          required
        />
        <FormInput
          rules={{ required: intl.formatMessage(messages.fileNameRequiredError) }}
          label={intl.formatMessage(messages.fileName)}
          name="fileName"
          required
        />
      </section>
      <section className="flex flex-row gap-4">
        <FileTypeSelector name="fileType" rules={{ required: true }} required />
      </section>
      <Chip value={url} size="L" normalCase flow />
      {fileType === FileType.Csv && <CsvOptions />}
    </div>
  );
}
