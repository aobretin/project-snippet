import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionPolicies.uploadProtectionPolicyModal';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Upload File',
      description: 'Policy File title',
    },
    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    uploadFileButtonText: {
      defaultMessage: 'Upload File',
      description: 'Upload File button text',
    },
  },
});
