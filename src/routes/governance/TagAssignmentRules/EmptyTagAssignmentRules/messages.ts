import { createMessages } from 'lib/createMessages';

const prefix = 'governance.tagAssignmentRulesTab.emptyTagAssignmentRules';
export const messages = createMessages({
  prefix,
  messages: {
    createTagAssignmentRulesText: {
      defaultMessage: 'Add Rule',
      description: 'Create new rule set button text',
    },

    getStartedTitle: {
      defaultMessage: 'No tag assignment rule created yet',
      description: 'Get started title',
    },

    getStartedTitleFiltersActive: {
      defaultMessage: 'No tag assignment rules found',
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

    createFirstTagAssignmentRuleButton: {
      defaultMessage: 'Create new tag assignment rule',
      description: 'Create First Tag Assignment Rule button text',
    },
  },
});
