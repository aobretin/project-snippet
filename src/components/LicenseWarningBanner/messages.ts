import { createMessages } from 'lib/createMessages';

const prefix = 'license-warning';
export const messages = createMessages({
  prefix,
  messages: {
    limitReached: {
      defaultMessage:
        'The record processing limit for your license has been reached. Please contact your system administrator.',
      description: 'A warning shown when the user has reached their processing limit',
    },
    expiring: {
      defaultMessage:
        'The license key for this instance will expire on {date}, after which the system will no longer be accessible. Please contact your system administrator. Need help? Check our <a>Customer Support Portal</a>.',
      description: 'A message that is shown when the users license is close to expiring',
    },
  },
});
