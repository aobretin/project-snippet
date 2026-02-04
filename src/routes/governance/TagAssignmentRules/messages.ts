import { createMessages } from 'lib/createMessages';

const prefix = 'governance.tagAssignmentRulesTab';
export const messages = createMessages({
  prefix,
  messages: {
    networkErrorDownload: {
      defaultMessage: 'Could not export tag assignment rules',
      description: 'Export error message',
    },
  },
});
