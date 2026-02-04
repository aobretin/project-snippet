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
    addProfileButton: {
      defaultMessage: 'Add profile',
      description: 'Add profile button',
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
      description: 'Unaproved status',
    },
    nameHeader: {
      defaultMessage: 'Name',
      description: 'Name header',
    },
    descriptionHeader: {
      defaultMessage: 'Description',
      description: 'Description header',
    },
    noDescriptionText: {
      defaultMessage: 'No description',
      description: 'No description text',
    },
    profilesLabel: {
      defaultMessage: 'Profiles',
      description: 'Profiles label',
    },
    createdLabel: {
      defaultMessage: 'Created',
      description: 'Created label',
    },
    deleteMenuText: {
      defaultMessage: 'Delete set',
      description: 'Delete detection profiles set menu text',
    },
    deleteGroupButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    deleteGroupModalTitle: {
      defaultMessage: 'Delete set',
      description: 'Delete modal title',
    },
    deleteGroupModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this set and associated detection profiles. This action cannot be undone.',
      description: 'Delete modal text',
    },
    groupDeleteSuccess: {
      defaultMessage: 'Set successfully deleted',
      description: 'Set delete success message',
    },
    groupDeleteError: {
      defaultMessage: 'Set could not be deleted',
      description: 'Set delete notification error text',
    },
    editGroup: {
      defaultMessage: 'Edit set',
      description: 'Edit detection profiles set menu item text',
    },
  },
});
