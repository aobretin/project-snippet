import { createMessages } from 'lib/createMessages';

const prefix = 'form.uploadFiles';
export const messages = createMessages({
  prefix,
  messages: {
    chooseFile: {
      defaultMessage: 'Choose a file to upload',
      description: 'Choose a file to upload',
    },
    maxSize: {
      defaultMessage: 'Max file size of 5Gb',
      description: 'Max file size',
    },
    supportedFileSizes: {
      defaultMessage: 'Supported file types are: {types}',
      description: 'Supported file types',
    },
    errorRequired: {
      defaultMessage: 'You must upload a file!',
      description: 'Error shown when the user has not uploaded a CSV file',
    },
    errorTooMany: {
      defaultMessage: 'You may only upload one file',
      description: 'Error shown when the user uploads mulitple files',
    },
    errorSizeLimit: {
      defaultMessage: 'File too large',
      description: 'Error shown when the user uploads a file that exceeds the file size limit',
    },
    multipleFiles: {
      defaultMessage: 'Multiple files',
      description: 'Multiple files',
    },
    fileMethodBtnText: {
      defaultMessage: 'Or, Paste Text',
      description: 'Or, Paste Text',
    },
    textMethodBtnText: {
      defaultMessage: 'Or, Upload File',
      description: 'Or, Upload File',
    },
  },
});
