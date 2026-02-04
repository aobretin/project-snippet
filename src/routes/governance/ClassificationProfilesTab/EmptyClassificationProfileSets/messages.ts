import { createMessages } from 'lib/createMessages';

const prefix = 'governance.classificationProfilesTab.emptyClassificationProfileSets';
export const messages = createMessages({
  prefix,
  messages: {
    createClassificationProfileSetButtonText: {
      defaultMessage: 'New set',
      description: 'Create new profile set button text',
    },

    getStartedTitle: {
      defaultMessage: 'No classification profile sets created yet',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Get started paragraph',
    },

    createFirstClassificationProfileSetButton: {
      defaultMessage: 'Create new set',
      description: 'Create First Protection Rule button text',
    },
  },
});
