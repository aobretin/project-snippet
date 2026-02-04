import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionPolicies';
export const messages = createMessages({
  prefix,
  messages: {
    protectionRulesTitle: {
      defaultMessage: 'Protection Policies',
      description: 'Protection Policies title',
    },
    savePolicyButtonText: {
      defaultMessage: 'Save Policy',
      description: 'Save Policy button text',
    },
    approvePolicyButtonText: {
      defaultMessage: 'Approve',
      description: 'Approve Policy button text',
    },
    unapprovePolicyButtonText: {
      defaultMessage: 'Unapprove',
      description: 'Unapprove Policy button text',
    },
    nameRequired: {
      defaultMessage: 'Name is required',
      description: 'Name is required',
    },
    longNameError: {
      defaultMessage: 'Name is too long',
      description: 'Name is too long',
    },
    duplicateNameError: {
      defaultMessage: 'A file with the name "{fileName}" already exists.',
      description: 'Duplicate file name error',
    },
    namePatternError: {
      defaultMessage: 'Please enter a valid name',
      description: 'Name should match the pattern',
    },
    updateSuccessMessage: {
      defaultMessage: 'Policy updated successfully',
      description: 'Policy updated successfully',
    },
    updateErrorMessage: {
      defaultMessage: 'Error updating policy',
      description: 'Error updating policy',
    },
  },
});
