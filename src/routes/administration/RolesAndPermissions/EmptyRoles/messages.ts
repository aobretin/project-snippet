import { createMessages } from 'lib/createMessages';

const prefix = 'administration.rolesAndPermissions.emptyRoles';
export const messages = createMessages({
  prefix,
  messages: {
    getStartedTitle: {
      defaultMessage: 'No roles created yet',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Get started paragraph',
    },
  },
});
