import { createMessages } from 'lib/createMessages';

const prefix = 'app';

export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Data Embassy',
      description: 'Tab Title',
    },
    dashboard: {
      defaultMessage: 'Dashboard',
      description: 'Dashboard module title',
    },
    projects: {
      defaultMessage: 'Projects',
      description: 'Projects module title',
    },
    governance: {
      defaultMessage: 'Governance',
      description: 'Governance module title',
    },
    administration: {
      defaultMessage: 'Administration',
      description: 'Administration module title',
    },
    audit: {
      defaultMessage: 'Audit',
      description: 'Audit module title',
    },
    unknown: {
      defaultMessage: 'Unknown',
      description: '?',
    },
  },
});
