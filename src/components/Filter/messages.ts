import { createMessages } from 'lib/createMessages';

const prefix = 'components.Filter';

export const messages = createMessages({
  prefix,
  messages: {
    cancel: {
      defaultMessage: 'cancel',
      description: 'Cancel button',
    },

    clearFilters: {
      defaultMessage: 'clear filters',
      description: 'Clear filters button',
    },

    clear: {
      defaultMessage: 'clear',
      description: 'Clear filters button, short',
    },

    apply: {
      defaultMessage: 'apply',
      description: 'Apply button',
    },

    filter: {
      defaultMessage: 'filters',
      description: 'Filter trigger button',
    },
  },
});
