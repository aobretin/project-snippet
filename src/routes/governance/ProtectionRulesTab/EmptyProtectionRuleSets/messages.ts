import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionRulesTab.emptyProtectionRuleSets';
export const messages = createMessages({
  prefix,
  messages: {
    createProtectionRuleSetButtonText: {
      defaultMessage: 'Create',
      description: 'Create new rule set button text',
    },

    getStartedTitle: {
      defaultMessage: 'No protection rule sets created yet',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Get started paragraph',
    },

    createFirstProtectionRuleSetButton: {
      defaultMessage: 'Create new rule set',
      description: 'Create First Protection Rule button text',
    },
  },
});
