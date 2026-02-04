import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionPolicies.protectionPoliciesFiles';
export const messages = createMessages({
  prefix,
  messages: {
    policyFilesTitle: {
      defaultMessage: 'Policy Files',
      description: 'Policy Files title',
    },
    createNewFileButtonText: {
      defaultMessage: 'Create New',
      description: 'Create New File button text',
    },
    uploadFileButtonText: {
      defaultMessage: 'Upload File',
      description: 'Upload File button text',
    },
    deleteModalTextFile: {
      defaultMessage:
        'You will also permanently lose all data related to this File and all its contents. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteModalTitleFile: {
      defaultMessage: 'Delete File',
      description: 'Delete modal title',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
  },
});
