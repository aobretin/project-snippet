import { createMessages } from 'lib/createMessages';

const prefix = 'administration.tagManagementTab.emptyTags';
export const messages = createMessages({
  prefix,
  messages: {
    createTagText: {
      defaultMessage: 'New tag',
      description: 'Create new tag button text',
    },

    getStartedTitle: {
      defaultMessage: 'No tags created yet',
      description: 'Get started title',
    },

    getStartedTitleFiltersActive: {
      defaultMessage: 'No tags found',
      description: 'Get started title filters',
    },

    getStartedParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Get started paragraph',
    },

    getStartedParagraphFiltersActive: {
      defaultMessage: 'Please refine your filters',
      description: 'Get started paragraph filters',
    },

    createFirstTagButton: {
      defaultMessage: 'Create new tag',
      description: 'Create First Tag button text',
    },
  },
});
