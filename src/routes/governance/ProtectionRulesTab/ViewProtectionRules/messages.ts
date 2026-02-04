import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionRulesTab.viewProtectionRuleSets';
export const messages = createMessages({
  prefix,
  messages: {
    nameHeader: {
      defaultMessage: 'Name',
      description: 'Name header',
    },
    descriptionHeader: {
      defaultMessage: 'Description',
      description: 'Description header',
    },
    noDescriptionText: {
      defaultMessage: 'No description',
      description: 'No description text',
    },
    rulesLabel: {
      defaultMessage: 'Rules',
      description: 'Rules label',
    },
    enabledLabel: {
      defaultMessage: 'Enabled',
      description: 'Enabled label',
    },
  },
});
