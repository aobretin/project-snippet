import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.configure.simulate';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Configure Output',
      description: 'Simulate title',
    },
    subtitle: {
      defaultMessage: 'Simulate description',
      description: 'Simulate description',
    },
    database: {
      defaultMessage: 'Database',
      description: 'Database tab',
    },
  },
});
