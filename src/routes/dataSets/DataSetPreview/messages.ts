import { createMessages } from 'lib/createMessages';

const prefix = 'dataSets.dataSetPreview';
export const messages = createMessages({
  prefix,
  messages: {
    previewDescription: {
      defaultMessage: 'Dataset Preview',
      description: 'Dataset Preview tab',
    },
    closeBtnText: {
      defaultMessage: 'Close',
      description: 'Close button text',
    },
  },
});
