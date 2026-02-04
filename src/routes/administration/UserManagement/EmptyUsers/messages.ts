import { createMessages } from 'lib/createMessages';

const prefix = 'administration.userManagement.emptyUsers';
export const messages = createMessages({
  prefix,
  messages: {
    getStartedTitle: {
      defaultMessage: 'No users created yet',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Get started paragraph',
    },
  },
});
