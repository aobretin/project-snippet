import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.gcp';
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
  },
});
