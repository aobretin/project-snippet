import { createMessages } from 'lib/createMessages';

const prefix = 'components.Loader';

export const messages = createMessages({
  prefix,
  messages: {
    loading: {
      defaultMessage: 'Loading',
      description: 'Loading message',
    },
  },
});
