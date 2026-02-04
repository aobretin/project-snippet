import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.result.previewOutput';
export const messages = createMessages({
  prefix,
  messages: {
    previewOutputTitle: {
      defaultMessage: 'Preview Output',
      description: 'Preview Output button',
    },
    tableTitle: {
      defaultMessage: 'Tables',
      description: 'Tables title',
    },
  },
});
