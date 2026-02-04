import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.exports';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Exports',
      description: 'Header title',
    },
    subtitle: {
      defaultMessage: 'This will contain the latest exports of the job.',
      description: 'Header subtitle',
    },
    outputDestination: {
      defaultMessage: 'Output Destination',
      description: 'The column header for output destination column',
    },
    outputRecords: {
      defaultMessage: 'Output Records',
      description: 'The column header for output records column',
    },
    started: {
      defaultMessage: 'Exported At',
      description: 'Started table header label',
    },
    status: {
      defaultMessage: 'Export Status',
      description: 'Status table header label',
    },
    noExportsTitle: {
      defaultMessage: 'No Exports found',
      description: 'No exports title',
    },
    noExportsTitleParagraph: {
      defaultMessage: 'There are no exports for this job available yet.',
      description: 'No exports paragraph',
    },
    completed: {
      defaultMessage: 'Completed',
      description: 'User friendly completed status label',
    },
    failed: {
      defaultMessage: 'Error',
      description: 'User friendly error status label',
    },
    running: {
      defaultMessage: 'Processing',
      description: 'User friendly processing status label',
    },
    stopped: {
      defaultMessage: 'Stopped',
      description: 'User friendly stopped status label',
    },
    submitted: {
      defaultMessage: 'Submitted',
      description: 'User friendly processing status label - job has been submitted',
    },
    created: {
      defaultMessage: 'Created',
      description: 'User friendly processing status label - job has been created',
    },
  },
});
