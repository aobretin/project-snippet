import { createMessages } from 'lib/createMessages';

const prefix = 'datepicker.input';
export const messages = createMessages({
  prefix,
  messages: {
    singleDateLabel: {
      defaultMessage: 'Date',
      description: 'Single Date input label',
    },

    rangeDateLabel: {
      defaultMessage: 'Period',
      description: 'Range Date input label',
    },
  },
});
