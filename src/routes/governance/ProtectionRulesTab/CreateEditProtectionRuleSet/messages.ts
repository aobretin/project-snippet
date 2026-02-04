import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionRulesTab.createEditProtectionRuleSet';
export const messages = createMessages({
  prefix,
  messages: {
    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    createButtonText: {
      defaultMessage: 'Create',
      description: 'Create button text',
    },
    createNetworkError: {
      defaultMessage: 'Could not create Rule set',
      description: 'Protection Rule set create Network Error Message',
    },
    createSuccessMessage: {
      defaultMessage: 'Successfully created Rule set',
      description: 'Protection Rule set creation success message',
    },
    createTitle: {
      defaultMessage: 'Create rule set',
      description: 'Create Rule set title',
    },
    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description label',
    },
    editNetworkError: {
      defaultMessage: 'Could not update Rule set',
      description: 'Protection Rule set edit Network Error Message',
    },
    editSuccessMessage: {
      defaultMessage: 'Successfully updated Rule set',
      description: 'Protection Rule set edit success message',
    },
    editTitle: {
      defaultMessage: 'Edit rule set',
      description: 'Edit Rule set title',
    },
    nameRequired: {
      defaultMessage: 'Rule set name is required',
      description: 'Protection Rule Set name is required error message',
    },
    protectionRuleSetNameLabel: {
      defaultMessage: 'Rule set name',
      description: 'Rule set Name label',
    },
    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
  },
});
