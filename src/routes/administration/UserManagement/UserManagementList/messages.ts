import { createMessages } from 'lib/createMessages';

const prefix = 'administration.userManagementTab.userManagementList';
export const messages = createMessages({
  prefix,
  messages: {
    username: {
      defaultMessage: 'User Name',
      description: 'Username label',
    },
    email: {
      defaultMessage: 'E-mail',
      description: 'Email Label',
    },
    groups: {
      defaultMessage: 'Groups',
      description: 'Groups Label',
    },
    roles: {
      defaultMessage: 'Roles',
      description: 'Roles Label',
    },
    added: {
      defaultMessage: 'Added',
      description: 'Added Label',
    },
  },
});
