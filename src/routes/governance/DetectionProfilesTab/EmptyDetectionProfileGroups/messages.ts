import { createMessages } from 'lib/createMessages';

const prefix = 'governance.detectionProfilesTab.emptyDetectionProfileGroups';
export const messages = createMessages({
  prefix,
  messages: {
    createDetectionProfileGroupButtonText: {
      defaultMessage: 'Create',
      description: 'Create new set button text',
    },

    getStartedTitle: {
      defaultMessage: 'Create your first set',
      description: 'Get started title',
    },

    getStartedParagraph: {
      defaultMessage: 'Click the button below to get started.',
      description: 'Get started paragraph',
    },

    createFirstDetectionProfileGroupButton: {
      defaultMessage: 'Create new set',
      description: 'Create First set button text',
    },
  },
});
