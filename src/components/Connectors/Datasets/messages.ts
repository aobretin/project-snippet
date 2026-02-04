import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.cassandra';
export const messages = createMessages({
  prefix,
  messages: {
    datasets: {
      defaultMessage: 'Dataset',
      description: 'Dataset label',
    },
    datasetsRequiredError: {
      defaultMessage: 'Dataset is required',
      description: 'Error: Dataset is required',
    },
  },
});
