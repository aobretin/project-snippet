import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionPolicies.emptyProtectionPolicies';
export const messages = createMessages({
  prefix,
  messages: {
    createNewFileButtonText: {
      defaultMessage: 'Create file',
      description: 'Create new file button text',
    },

    getStartedTitle: {
      defaultMessage: 'No files created yet',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage: 'Click create or upload buttons below to start',
      description: 'Get started paragraph',
    },

    uploadFileButtonText: {
      defaultMessage: 'Upload file',
      description: 'Upload file button text',
    },
  },
});
