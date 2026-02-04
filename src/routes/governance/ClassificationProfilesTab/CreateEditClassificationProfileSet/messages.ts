import { createMessages } from 'lib/createMessages';

const prefix = 'governance.classificationProfilesTab.createEditClassificationProfileSet';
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
      defaultMessage: 'Could not create Profile set',
      description: 'Classification Profile set create Network Error Message',
    },
    createSuccessMessage: {
      defaultMessage: 'Successfully created Profile set',
      description: 'Classification Profile set creation success message',
    },
    createTitle: {
      defaultMessage: 'Create new set',
      description: 'Create new Profile set title',
    },
    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description label',
    },
    editNetworkError: {
      defaultMessage: 'Could not update Profile set',
      description: 'Classification Profile set edit Network Error Message',
    },
    editSuccessMessage: {
      defaultMessage: 'Successfully updated Profile set',
      description: 'Classification Profile set edit success message',
    },
    editTitle: {
      defaultMessage: 'Edit profile set',
      description: 'Edit Profile set title',
    },
    nameRequired: {
      defaultMessage: 'Profile set name is required',
      description: 'Classification Profile Set name is required error message',
    },
    classificationProfileSetNameLabel: {
      defaultMessage: 'Set name',
      description: 'Profile set Name label',
    },
    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
  },
});
