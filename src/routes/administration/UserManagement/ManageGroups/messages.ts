import { createMessages } from 'lib/createMessages';

const prefix = 'administration.userManagementTab.manageGroups';
export const messages = createMessages({
  prefix,
  messages: {
    addGroup: {
      defaultMessage: 'Add group',
      description: 'Add new group button text',
    },
    addGroupTitle: {
      defaultMessage: 'New group',
      description: 'Add New Group modal title',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    create: {
      defaultMessage: 'Create',
      description: 'Create button label',
    },
    createSuccessMessage: {
      defaultMessage: 'Group successfully created',
      description: 'Group create success message',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    deleteModalText: {
      defaultMessage:
        'Are you sure you want to delete the group? All users for whom this group was the only one they belonged to will be without a group.',
      description: 'Delete modal text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete group',
      description: 'Delete modal title',
    },
    edit: {
      defaultMessage: 'Edit',
      description: 'Edit column',
    },
    editGroupTitle: {
      defaultMessage: 'Edit group',
      description: 'Edit group modal title',
    },
    editSuccessMessage: {
      defaultMessage: 'Group successfully edited',
      description: 'Group edit success message',
    },
    getStartedParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Get started paragraph',
    },
    getStartedTitle: {
      defaultMessage: 'No groups created yet',
      description: 'Get started title',
    },
    groupDeleteSuccess: {
      defaultMessage: 'Group successfully deleted',
      description: 'Group delete success message',
    },
    groupDeleteError: {
      defaultMessage: 'Group could not be deleted',
      description: 'Group delete notification error text',
    },
    groupName: {
      defaultMessage: 'Group name',
      description: 'Group Name column',
    },
    groupNameLabel: {
      defaultMessage: 'Group name',
      description: 'Group name label',
    },
    groupNameRequired: {
      defaultMessage: 'Group name is required',
      description: 'Group name required error message',
    },
    manageGroups: {
      defaultMessage: 'Manage Groups',
      description: 'Manage Groups title',
    },
    networkErrorCreate: {
      defaultMessage: 'Could not create Group',
      description: 'Network error message for create group',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not edit Group',
      description: 'Network error message for edit group',
    },
    numberOfUsers: {
      defaultMessage: 'Number of users',
      description: 'numberOfUsers column',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    usersLabel: {
      defaultMessage: 'Users',
      description: 'Users label',
    },
    usersRoles: {
      defaultMessage: 'Users roles',
      description: 'Group Name column',
    },
    duplicateNameError: {
      defaultMessage: 'Document not unique.',
      description: 'Duplicate Group Name Error',
    },
  },
});
