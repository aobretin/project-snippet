import { createMessages } from 'lib/createMessages';

const prefix = 'components.dialog';
export const messages = createMessages({
  prefix,
  messages: {
    confirmDialogLabel: {
      defaultMessage: 'Type confirmation here',
      description: 'Type confirmation here label',
    },
    confirmDialogWordLabel: {
      defaultMessage: 'Type "{word}" to confirm',
      description: 'Type confirmation word label label',
    },
    cancelBtnLabel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
  },
});
