import { createMessages } from 'lib/createMessages';

const prefix = 'administration.userManagementTab.editUserModal';
export const messages = createMessages({
  prefix,
  messages: {
    editUserRoleTitle: {
      defaultMessage: 'Edit user roles',
      description: 'Edit user roles modal title',
    },
    userNameLabel: {
      defaultMessage: 'User name',
      description: 'user name label',
    },
    groupsLabel: {
      defaultMessage: 'Groups',
      description: 'Groups label',
    },
    rolesLabel: {
      defaultMessage: 'Roles',
      description: 'Roles label',
    },
    saveBtnText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    cancelBtnText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    editSuccessMessage: {
      defaultMessage: 'User successfully edited',
      description: 'User edit success message',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not edit User.',
      description: 'Network error message',
    },
  },
});
