import { createMessages } from 'lib/createMessages';

const prefix = 'administration.tagManagementTab.bulkAddTags';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Import tags',
      description: 'Add bulk Tag modal title',
    },
    tagsNameLabel: {
      defaultMessage: 'Tags (one per line)',
      description: 'Tags name label',
    },
    tagNameRequired: {
      defaultMessage: 'At least one tag name is required',
      description: 'Tags name required error message',
    },
    categoryLabel: {
      defaultMessage: 'Category',
      description: 'Category label',
    },
    importBtnText: {
      defaultMessage: 'Import',
      description: 'Import button text',
    },
    cancelBtnText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    successHeader: {
      defaultMessage: 'Successfully imported tags!',
      description:
        'The header for a message that is shown after a user has successfully imported tags',
    },
    successDetails: {
      defaultMessage: '{count, number} {count, plural, one {tag was} other {tags were}} imported.',
      description: 'A count of how many tags were successfully imported',
    },
    duplicateTagError: {
      defaultMessage: 'Tag already exists',
      description:
        'An error message that is shown if the user has attempted to import a tag that already exists',
    },
    importTagErrorHeader: {
      defaultMessage: 'Failed to import tag "{tag}"',
      description: 'The message header that is displayed when the attempt to import a tag fails',
    },
    importTagError: {
      defaultMessage: 'Error message: {error}',
      description:
        'A message that describes an arbitrary error message that has been returned from the server',
    },
    generalError: {
      defaultMessage:
        'There was a problem while attempting to import the tags. Please contact support.',
      description: 'A message that is shown when an unexpected error has occurred',
    },
    generalErrorCode: {
      defaultMessage: 'Error code: {errorCode}',
      description: 'The error code label',
    },
    generalErrorMessage: {
      defaultMessage: 'Error message: {errorMessage}',
      description: 'The error message label',
    },
    import: {
      defaultMessage: 'Import',
      description: 'Text for the button the user will click to perform the tag import',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Import tags modal cancel button',
    },
    closeBtnText: {
      defaultMessage: 'Close',
      description:
        'Text that is shown in a button that the user will click to close the modal after tags are imported',
    },
    networkError: {
      defaultMessage: 'Could not import tags',
      description: 'Network error message',
    },
  },
});
