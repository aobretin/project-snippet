import { DetectionProfileApprovalStatus } from 'api-gen/api';
import { createMessages } from 'lib/createMessages';

const prefix = 'governance.detectionProfilesTab.viewDetectionProfile';
export const messages = createMessages({
  prefix,
  messages: {
    about: {
      defaultMessage: 'About set',
      description: 'About set set label',
    },
    created: {
      defaultMessage: 'Created',
      description: 'Number of Created label',
    },
    group: {
      defaultMessage: 'Set',
      description: 'Set label',
    },
    profiles: {
      defaultMessage: 'Profiles',
      description: 'Profiles label',
    },
    profileNameTableHeader: {
      defaultMessage: 'Profile name',
      description: 'Profile name table header',
    },
    descriptionTableHeader: {
      defaultMessage: 'Description',
      description: 'Description table header',
    },
    approvalStatusTableHeader: {
      defaultMessage: 'Approval status',
      description: 'Approval status table header',
    },
    profileIdTableHeader: {
      defaultMessage: 'Profile ID',
      description: 'Profile ID table header',
    },
    createdTableHeader: {
      defaultMessage: 'Created',
      description: 'Created table header',
    },
    noGroupProfiles: {
      defaultMessage: 'Create your first profile',
      description: 'No profiles message',
    },
    createGroupProfile: {
      defaultMessage: 'Click the button below to get started',
      description: 'No profiles message paragraph',
    },
    createButtonText: {
      defaultMessage: 'New Profile',
      description: 'Create button text',
    },
    [DetectionProfileApprovalStatus.Approved]: {
      defaultMessage: 'Approved',
      description: 'Approved status',
    },
    [DetectionProfileApprovalStatus.Unapproved]: {
      defaultMessage: 'Not approved',
      description: 'Unapproved status',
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
    profileDeleteSuccess: {
      defaultMessage: 'Profile successfully deleted',
      description: 'Profile delete success message',
    },
    profileDeleteError: {
      defaultMessage: 'Profile could not be deleted',
      description: 'Profile delete notification error text',
    },
  },
});
