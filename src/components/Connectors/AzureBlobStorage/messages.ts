import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.azureBlobStorage';
export const messages = createMessages({
  prefix,
  messages: {
    containerName: {
      defaultMessage: 'Container Name',
      description: 'Azure Blob Storage config form, Container Name label',
    },
    accountName: {
      defaultMessage: 'Account Name',
      description: 'Azure Blob Storage config form, Account Name label',
    },
    accountSecret: {
      defaultMessage: 'Account Secret',
      description: 'Azure Blob Storage config form, Account Secret label',
    },
    filePath: {
      defaultMessage: 'File Path',
      description: 'File Path label',
    },
    bucketNameRequiredError: {
      defaultMessage: 'Bucket Name is required',
      description: 'Bucket Name is required',
    },
    filePathRequiredError: {
      defaultMessage: 'File Path is required',
      description: 'File Path is required',
    },
    accountNameRequiredError: {
      defaultMessage: 'Account Name is required',
      description: 'Azure Blob Storage config form, missing Account Name error',
    },
    containerNameRequiredError: {
      defaultMessage: 'Container Name is required',
      description: 'Azure Blob Storage config form, missing Container Name error',
    },
    accountSecretRequiredError: {
      defaultMessage: 'Account Secret is required',
      description: 'Azure Blob Storage config form, missing Account Secret error',
    },
  },
});
