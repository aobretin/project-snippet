import { createMessages } from 'lib/createMessages';

const prefix = 'governance.classificationProfilesTabs.createClassificationProfileModal';
export const messages = createMessages({
  prefix,
  messages: {
    createNewProfileTitle: {
      defaultMessage: 'Create new Classification Profile',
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
    setRequiredError: {
      defaultMessage: 'Set is required',
      description: 'Set is required error',
    },
    setLabel: {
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
    classificationProfileCreateSuccessMessage: {
      defaultMessage: 'Classification profile created successfully',
      description: 'classification profile created successfully message',
    },
    classificationProfileCreateErrorMessage: {
      defaultMessage: 'Failed to create classification profile',
      description: 'Failed to create classification profile message',
    },
    classificationProfileUpdateSuccessMessage: {
      defaultMessage: 'Classification profile updated successfully',
      description: 'classification profile updated successfully message',
    },
    classificationProfileUpdateErrorMessage: {
      defaultMessage: 'Failed to update classification profile',
      description: 'Failed to update classification profile message',
    },
    editProfileTitle: {
      defaultMessage: 'Edit profile',
      description: 'Title for edit classification profile modal',
    },
    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Button label for button used to save classification profile',
    },
    fileUploadLabel: {
      defaultMessage: 'Upload classifer package (.zip; required)',
      description: 'helper text explaining the type of file required',
    },
  },
});
