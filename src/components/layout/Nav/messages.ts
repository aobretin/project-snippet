import { createMessages } from 'lib/createMessages';

const prefix = 'nav';

export const messages = createMessages({
  prefix,
  messages: {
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
    logoutText: {
      defaultMessage: 'Log Out',
      description: 'Log Out button text',
    },
    userGuide: {
      defaultMessage: 'User Guide',
      description: 'User Guide button text',
    },
    customerSupport: {
      defaultMessage: 'Customer support',
      description: 'Customer support button text',
    },
    viewEULA: {
      defaultMessage: 'View EULA',
      description: 'View EULA button text',
    },
    apiDocs: {
      defaultMessage: 'API docs',
      description: 'API docs button text',
    },
    about: {
      defaultMessage: 'About Data Embassy',
      description: 'About Data Embassy button text',
    },
    username: {
      defaultMessage: 'Username',
      description: 'Label for username',
    },
    roles: {
      defaultMessage: 'Role(s)',
      description: 'Label for roles',
    },
    groups: {
      defaultMessage: 'Group(s)',
      description: 'Label for groups',
    },
    structured: {
      defaultMessage: 'Structured/Tabular data',
      description: 'Structured data label',
    },
    unstructured: {
      defaultMessage: 'Unstructured text',
      description: 'Unstructured text label',
    },
  },
});
