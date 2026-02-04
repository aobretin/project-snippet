import { createMessages } from 'lib/createMessages';

const prefix = 'administration.importConfigurations';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Import Configurations',
      description: 'Import Configurations modal title',
    },
    cancelBtnText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    uploadBtnText: {
      defaultMessage: 'Upload',
      description: 'Upload button text',
    },
    closeBtnText: {
      defaultMessage: 'Close',
      description: 'Close button text',
    },
    uploadError: {
      defaultMessage: 'Could not upload file',
      description: 'upload error',
    },
    uploadSuccessMessage: {
      defaultMessage: '{itemsNo} objects imported',
      description: 'upload success',
    },
    filesHintText: {
      defaultMessage:
        'Select your configuration file to upload and begin importing it into Data Embassy',
      description: 'files hint text',
    },
    uploadMessage: {
      defaultMessage: 'Uploading...',
      description: 'uploading text',
    },
    importFilesTableHeader: {
      defaultMessage: 'Import File',
      description: 'import file table header',
    },
    importResultsTableHeader: {
      defaultMessage: 'Results',
      description: 'Import Results  table header',
    },
    importResultsDetailedData: {
      defaultMessage:
        '<bolded>{exportType}:</bolded> {imported} imported, {updated} updated, {skipped} skipped, {failed} failed',
      description: 'Detailed import results',
    },
    uploadProgress: {
      defaultMessage: 'Uploading...',
      description: 'upload progress',
    },
    uploadFinishedProgress: {
      defaultMessage: 'Finished',
      description: 'upload Finished progress',
    },
  },
});
