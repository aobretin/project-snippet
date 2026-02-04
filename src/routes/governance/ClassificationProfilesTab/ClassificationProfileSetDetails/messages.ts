import { createMessages } from 'lib/createMessages';
import { ClassificationProfileApprovalStatus } from 'api-gen/api';

const prefix = 'governance.classificationProfilesTab.classificationProfileSetDetails';
export const messages = createMessages({
  prefix,
  messages: {
    about: {
      defaultMessage: 'About Classification set',
      description: 'About classification profile set label',
    },
    createButton: {
      defaultMessage: 'Add profile',
      description: 'Add profile button label',
    },
    created: {
      defaultMessage: 'Created',
      description: 'Created date of classification profile set',
    },
    createParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Instruction to create classification profile',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this Classification Profile Set. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete Classification Profile Set',
      description: 'Delete modal title',
    },
    deleteProfileSet: {
      defaultMessage: 'Delete',
      description: 'Delete profile set menu item text',
    },
    disabledTooltipText: {
      defaultMessage: 'This classification profile set cannot be deleted. It is currently in use.',
      description: 'Disabled Text for tooltip',
    },
    editProfileSet: {
      defaultMessage: 'Edit set',
      description: 'Edit profile set menu item text',
    },
    profileId: {
      defaultMessage: 'Profile ID',
      description: 'Profile ID label',
    },
    addProfileButton: {
      defaultMessage: 'Add profile',
      description: 'Create add profile button',
    },
    profileSetDeleteSuccess: {
      defaultMessage: 'Classification Profile Set successfully deleted',
      description: 'Classification Profile Set delete success message',
    },
    profileSetDeleteError: {
      defaultMessage: 'Classification Profile Set could not be deleted',
      description: 'Classification Profile Set delete notification error text',
    },
    profileName: {
      defaultMessage: 'Profile name',
      description: 'Profile name label',
    },
    profileDescription: {
      defaultMessage: 'Description',
      description: 'Classification Profile description label',
    },
    profiles: {
      defaultMessage: 'Profiles',
      description: 'Profiles label',
    },
    profileSet: {
      defaultMessage: 'Classification set',
      description: 'Classification Profile set label',
    },
    approvalStatus: {
      defaultMessage: 'Approval Status',
      description: 'Classification Profile Approval Status label',
    },
    profileDeleteSuccess: {
      defaultMessage: 'Profile successfully deleted',
      description: 'Profile delete success message',
    },
    profileDeleteError: {
      defaultMessage: 'Profile could not be deleted',
      description: 'Profile delete notification error text',
    },
    deleteProfileModalTitle: {
      defaultMessage: 'Delete profile',
      description: 'Delete modal title',
    },
    deleteProfileModalText: {
      defaultMessage: 'Are you sure you want to delete the profile? This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteProfileButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    noSetProfiles: {
      defaultMessage: 'Create your first profile',
      description: 'No profiles message',
    },
    createSetProfile: {
      defaultMessage: 'Click the button below to get started',
      description: 'No profiles message paragraph',
    },
    createButtonText: {
      defaultMessage: 'New Profile',
      description: 'Create button text',
    },
    [ClassificationProfileApprovalStatus.Approved]: {
      defaultMessage: 'Approved',
      description: 'Approved status',
    },
    [ClassificationProfileApprovalStatus.Unapproved]: {
      defaultMessage: 'Not approved',
      description: 'Unapproved status',
    },
  },
});
