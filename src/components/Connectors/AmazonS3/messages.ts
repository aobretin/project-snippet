import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.s3';
export const messages = createMessages({
  prefix,
  messages: {
    bucketName: {
      defaultMessage: 'Bucket Name',
      description: 'Bucket Name label',
    },
    filePathName: {
      defaultMessage: 'File Path & Name',
      description: 'File Path & Name label',
    },
    bucketNameRequiredError: {
      defaultMessage: 'Bucket Name is required',
      description: 'Bucket Name is required',
    },
    filePathNameRequiredError: {
      defaultMessage: 'File Path and Name are required',
      description: 'File Path and Name are required',
    },
    accessKeyRequiredError: {
      defaultMessage: 'Access Key is required',
      description: 'Access Key is required',
    },
    secretKeyRequiredError: {
      defaultMessage: 'Secret Key is required',
      description: 'Secret Key is required',
    },
    accessKey: {
      defaultMessage: 'Access Key',
      description: 'Azure Blob Storage config form, Access Key label',
    },
    secretKey: {
      defaultMessage: 'Secret Key',
      description: 'Azure Blob Storage config form, Secret Key label',
    },
  },
});
