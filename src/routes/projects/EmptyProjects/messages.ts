import { createMessages } from 'lib/createMessages';

const prefix = 'projects.emptyProjects';
export const messages = createMessages({
  prefix,
  messages: {
    createProjectButtonText: {
      defaultMessage: 'Create Project',
      description: 'Create Project button text',
    },

    getStartedTitle: {
      defaultMessage: 'Get started',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage:
        'Data Embassy projects organize your datasets and Variant Twins. Click the link below to get started.',
      description: 'Get started paragraph',
    },

    createFirstProjectButtonText: {
      defaultMessage: 'Create your first project',
      description: 'Create First Project button text',
    },
  },
});
