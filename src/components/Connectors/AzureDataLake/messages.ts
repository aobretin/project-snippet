import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.azureDataLake';
export const messages = createMessages({
  prefix,
  messages: {
    accountName: {
      defaultMessage: 'Account Name',
      description: 'Azure Data Lake config form, Account Name label',
    },
    fileName: {
      defaultMessage: 'File Name',
      description: 'Azure Data Lake config form, File Name label',
    },
    accessKey: {
      defaultMessage: 'Access Key',
      description: 'Azure Data Lake config form, Access Key label',
    },
    containerName: {
      defaultMessage: 'Container Name',
      description: 'Azure Data Lake config form, Container Name label',
    },
    credential: {
      defaultMessage: 'Credential',
      description: 'Azure Data Lake config form, Credential label',
    },
    accessKeyRequiredError: {
      defaultMessage: 'Access Key is required',
      description: 'Azure Data Lake config form, missing Access Key error',
    },
    containerNameRequiredError: {
      defaultMessage: 'Container Name is required',
      description: 'Azure Data Lake config form, missing Container Name error',
    },
    credentialRequiredError: {
      defaultMessage: 'Credential is required',
      description: 'Azure Data Lake config form, missing Credential error',
    },
    accountNameRequiredError: {
      defaultMessage: 'Account Name is required',
      description: 'Azure Data Lake config form, missing Account Name error',
    },
    fileNameRequiredError: {
      defaultMessage: 'File Name is required',
      description: 'Azure Data Lake config form, missing File Name error',
    },
  },
});
