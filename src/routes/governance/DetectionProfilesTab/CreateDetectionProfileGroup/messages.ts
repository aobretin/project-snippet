import { createMessages } from 'lib/createMessages';

const prefix = 'governance.detectionProfilesTab.createDetectionProfileGroup';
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
      defaultMessage: 'Could not create profile set',
      description: 'Detection Profile Set create Network Error Message',
    },
    createSuccessMessage: {
      defaultMessage: 'Successfully created set',
      description: 'Detection Profile Set creation success message',
    },
    createTitle: {
      defaultMessage: 'Create set',
      description: 'Create Detection Profile Set title',
    },
    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description label',
    },
    nameRequired: {
      defaultMessage: 'Set name is required',
      description: 'Detection Profile Set name is required error message',
    },
    profileGroupNameLabel: {
      defaultMessage: 'Set name',
      description: 'Detection Profile Set Name label',
    },
    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    editNetworkError: {
      defaultMessage: 'Could not update Set',
      description: 'Detection set edit Network Error Message',
    },
    editSuccessMessage: {
      defaultMessage: 'Successfully updated Set',
      description: 'Detection set edit success message',
    },
    editTitle: {
      defaultMessage: 'Edit set',
      description: 'Edit detection set title',
    },
  },
});
