import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.result.export';
export const messages = createMessages({
  prefix,
  messages: {
    exportTitle: {
      defaultMessage: 'Export Variant Twin',
      description: 'Export Variant Twin title',
    },
    closeButtonText: {
      defaultMessage: 'Close',
      description: 'Close button text',
    },
    startButtonText: {
      defaultMessage: 'Start',
      description: 'Start button text',
    },
    outputTypeSelect: {
      defaultMessage: 'Select Output Type',
      description: 'Select Output Type',
    },
    exportSuccessMessage: {
      defaultMessage: 'Variant Twin exported successfully',
      description: 'Variant Twin export successfully',
    },
    networkError: {
      defaultMessage: 'Could not export Variant Twin',
      description: 'Variant Twin Network Export Error Message',
    },
  },
});
