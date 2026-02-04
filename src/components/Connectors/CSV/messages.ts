import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.csv';
export const messages = createMessages({
  prefix,
  messages: {
    delimiter: {
      defaultMessage: 'Delimiter',
      description: 'Delimiter',
    },
    quoteCharacter: {
      defaultMessage: 'Quote character',
      description: 'Quote character',
    },
    escapeCharacter: {
      defaultMessage: 'Escape character',
      description: 'Escape character',
    },
    encoding: {
      defaultMessage: 'Encoding',
      description: 'Encoding',
    },
    lineEndings: {
      defaultMessage: 'Line endings',
      description: 'Line endings',
    },
    firstRowColumnNames: {
      defaultMessage: 'First row contains column names',
      description: 'First row contains column names',
    },
    multipleFiles: {
      defaultMessage: 'Multiple files',
      description: 'Multiple files',
    },
    delimiterRequiredError: {
      defaultMessage: 'Delimiter is required',
      description: 'Delimiter is required',
    },
    quoteRequiredError: {
      defaultMessage: 'Quote is required',
      description: 'Quote is required',
    },
    escapeRequiredError: {
      defaultMessage: 'Espace character is required',
      description: 'Espace character is required',
    },
  },
});
