import { createMessages } from 'lib/createMessages';

const prefix = 'administration.rolesAndPermissions';
export const messages = createMessages({
  prefix,
  messages: {
    networkErrorDownload: {
      defaultMessage: 'Could not export roles',
      description: 'Export error message',
    },
    export: {
      defaultMessage: 'Export',
      description: 'A label for the link that allows a user to export roles',
    },
    import: {
      defaultMessage: 'Import',
      description: 'A label for the link that allows a user to import roles',
    },
    createNewRoleBtnText: {
      defaultMessage: 'Create new role',
      description: 'Create new role button text',
    },
  },
});
