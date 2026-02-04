import { createMessages } from 'lib/createMessages';

const prefix = 'invalid-license';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Invalid License',
      description: 'title',
    },
    description: {
      defaultMessage: 'The license key for this instance is expired or invalid.',
      description: 'Description of the problem',
    },
    pleaseContact: {
      defaultMessage: 'Please contact the system administrator.',
      description: 'A message asking the user to contact the system admin',
    },
    logout: {
      defaultMessage: 'Log out',
      description: 'Allow the user to log out',
    },
    needHelp: {
      defaultMessage: 'Need help? Check out: ',
      description: 'Directs the user to the support site',
    },
    supportSite: {
      defaultMessage: 'Customer Support Portal',
      description: 'Title of the support page',
    },
  },
});
