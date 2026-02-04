import { createMessages } from 'lib/createMessages';

const prefix = 'components.timeoutModal';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Session Timeout',
      description: 'title for the timeout modal',
    },
    keepWorking: {
      defaultMessage: 'Keep Working',
      description: 'text for the Keep Working button',
    },
    logout: {
      defaultMessage: 'Log Out',
      description: 'text for Log Out button',
    },
    timeoutText: {
      defaultMessage: 'Your session will expire in:',
      description: 'descriptive text for the timeout warning',
    },
  },
});
