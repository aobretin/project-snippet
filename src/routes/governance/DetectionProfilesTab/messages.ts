import { createMessages } from 'lib/createMessages';

const prefix = 'governance.detectionProfilesTabs';
export const messages = createMessages({
  prefix,
  messages: {
    createNewGroupButtonText: {
      defaultMessage: 'New set',
      description: 'New set button text',
    },
    createNewProfileText: {
      defaultMessage: 'New profile',
      description: 'New profile button text',
    },
  },
});
