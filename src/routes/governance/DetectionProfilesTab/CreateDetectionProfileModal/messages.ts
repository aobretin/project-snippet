import { createMessages } from 'lib/createMessages';

const prefix = 'governance.detectionProfilesTabs.createDetectionProfileModal';
export const messages = createMessages({
  prefix,
  messages: {
    createNewProfileTitle: {
      defaultMessage: 'Create new profile',
      description: 'Create new profile title',
    },
    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    createButtonText: {
      defaultMessage: 'Create',
      description: 'Create button text',
    },
    nameRequiredError: {
      defaultMessage: 'Name is required',
      description: 'Name is required error',
    },
    groupRequiredError: {
      defaultMessage: 'Set is required',
      description: 'Set is required error',
    },
    groupLabel: {
      defaultMessage: 'Set',
      description: 'Set label',
    },
    nameLabel: {
      defaultMessage: 'Profile Name',
      description: 'Profile Name label',
    },
    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description label',
    },
    detectionProfileCreateSuccessMessage: {
      defaultMessage: 'Detection profile created successfully',
      description: 'Detection profile created successfully message',
    },
    detectionProfileCreateErrorMessage: {
      defaultMessage: 'Failed to create detection profile',
      description: 'Failed to create detection profile message',
    },
    detectionProfileUpdateSuccessMessage: {
      defaultMessage: 'Detection profile updated successfully',
      description: 'Detection profile updated successfully message',
    },
    detectionProfileUpdateErrorMessage: {
      defaultMessage: 'Failed to update detection profile',
      description: 'Failed to update detection profile message',
    },
    filesHintText: {
      defaultMessage: 'You can create an empty state or upload a profile',
      description: 'Profile file upload label',
    },
    editProfileTitle: {
      defaultMessage: 'Edit profile',
      description: 'Title for edit detection profile modal',
    },
    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Button label for button used to save detection profile',
    },
  },
});
