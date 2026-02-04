import { createMessages } from 'lib/createMessages';

const prefix = 'components.AboutModal';
export const messages = createMessages({
  prefix,
  messages: {
    build: {
      defaultMessage: 'Build info',
      description: 'About Data Embassy modal, build info label',
    },
    columnsLeftLabel: {
      defaultMessage: 'Columns left (per license)',
      description: 'About Data Embassy modal, license limit info label',
    },
    closeButtonText: {
      defaultMessage: 'Close',
      description: 'Close Button Text',
    },
    licenseExpirationDate: {
      defaultMessage: 'License expiration date',
      description: 'About Data Embassy modal, license expiration date title',
    },
    title: {
      defaultMessage: 'About Data Embassy',
      description: 'Header title',
    },
    viewEULA: {
      defaultMessage: 'View EULA',
      description: 'View EULA button text',
    },
    unlimitedColumnsText: {
      defaultMessage: 'Unlimited',
      description: 'About Data Embassy modal, unlimited columns text',
    },
  },
});
