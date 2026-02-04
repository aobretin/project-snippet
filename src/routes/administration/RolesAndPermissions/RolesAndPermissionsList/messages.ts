import { createMessages } from 'lib/createMessages';

const prefix = 'administration.rolesAndPermissions.rolesAndPermissionsList';
export const messages = createMessages({
  prefix,
  messages: {
    name: {
      defaultMessage: 'Name',
      description: 'Role name label',
    },
    description: {
      defaultMessage: 'Description',
      description: 'Description Label',
    },
  },
});
