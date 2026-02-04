import { createMessages } from 'lib/createMessages';

const prefix = 'components.importFileModal';

export const messages = createMessages({
  prefix,
  messages: {
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    chooseFile: {
      defaultMessage: 'Drag and drop a file here, or click to select a file',
      description: 'The message that is displayed in the import file upload area',
    },
    failedCount: {
      defaultMessage:
        '{failed, number} {failed, plural, one {{importedEntityType}} other {{importedEntityType}s}} cannot be imported.',
      description: 'A summary of how many entities failed',
    },
    fileInvalid: {
      defaultMessage: '"{filename}" is not a valid {importedEntityType} Export file.',
      description: 'An error that is shown when the user attempts to import an invalid file',
    },
    import: {
      defaultMessage:
        'Import {entityCount, number} {entityCount, plural, one {{importedEntityType}} other {{importedEntityType}s}}',
      description: 'Import button text',
    },
    importCount: {
      defaultMessage:
        '{imported, number} {imported, plural, one {{importedEntityType}} other {{importedEntityType}s}} will be imported.',
      description: 'A summary of how many entities will be imported',
    },
    importDisabled: {
      defaultMessage: 'Import',
      description: 'Disabled import button text',
    },
    loading: {
      defaultMessage: 'Importing...',
      description: 'A message that is shown when the import is loading',
    },
    maxFileSize: {
      defaultMessage: 'Max file size of 5GB',
      description: 'An informative message about the maximum size of file import',
    },
    modalTitle: {
      defaultMessage: 'Import {importedEntityType}',
      description: 'Import modal title',
    },
    onlyOneFile: {
      defaultMessage: 'You may only import 1 file at a time!',
      description: 'An error that is shown if the user attempts to import multiple files',
    },
    selectFileMessageHelper: {
      defaultMessage: 'Supported file types are: .json',
      description: 'Drag and drop / select file helper',
    },
    skipCount: {
      defaultMessage:
        '{skipped, number} {skipped, plural, one {{importedEntityType}} other {{importedEntityType}s}} will not be imported because {skipped, plural, one {it} other {they}} already {skipped, plural, one {exists} other {exist}}.',
      description: 'A summary of how many entities will be imported',
    },
    unknownError: {
      defaultMessage:
        'There was a problem while attempting to import the file. Please contact support.',
      description:
        "An error message that is shown as a fallback, when we don't know what happened.",
    },
    updateCount: {
      defaultMessage:
        '{updated, number} {updated, plural, one {{importedEntityType}} other {{importedEntityType}s}} will be updated.',
      description: 'A summary of how many entities will be updated',
    },
  },
});
