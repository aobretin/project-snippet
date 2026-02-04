import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.result';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Result',
      description: 'Header title',
    },
    subtitle: {
      defaultMessage:
        'This will contain the latest result of the job. You can see the result of this work in the table.',
      description: 'Header subtitle',
    },
    noResult: {
      defaultMessage: 'No result yet.',
      description: 'No result message',
    },
    taskStatus: {
      defaultMessage: 'Status',
      description: 'Task Status label',
    },
    taskStep: {
      defaultMessage: 'Step',
      description: 'Task Step label',
    },
    taskStartTime: {
      defaultMessage: 'Start time',
      description: 'Task Start Time label',
    },
    taskEndTime: {
      defaultMessage: 'End time',
      description: 'Task End Time label',
    },
    taskResult: {
      defaultMessage: 'Result',
      description: 'Task Result label',
    },
    viewProgressBtnText: {
      defaultMessage: 'View progress',
      description: 'View progress button text',
    },
    jobCompletedStatus: {
      defaultMessage: 'Job Completed',
      description: 'Job Completed Status',
    },
    jobFailedStatus: {
      defaultMessage: 'Job Failed',
      description: 'Job Failed Status',
    },
    viewProgressTitle: {
      defaultMessage: 'Variant Twin Progress',
      description: 'View Progress Title',
    },
    closeButtonText: {
      defaultMessage: 'Close',
      description: 'Close Button Text',
    },
    statusLabel: {
      defaultMessage: 'Status',
      description: 'Status Label',
    },
    startTimeLabel: {
      defaultMessage: 'Start time',
      description: 'Start Time Label',
    },
    endTimeLabel: {
      defaultMessage: 'End time',
      description: 'End Time Label',
    },
    errorScoreMessage: {
      defaultMessage: 'Error',
      description: 'Error score message',
    },
    poorScoreMessage: {
      defaultMessage: 'Poor',
      description: 'Poor score message',
    },
    averageScoreMessage: {
      defaultMessage: 'Average',
      description: 'Average score message',
    },
    moderateScoreMessage: {
      defaultMessage: 'Moderate',
      description: 'Moderate score message',
    },
    goodScoreMessage: {
      defaultMessage: 'Good',
      description: 'Good score message',
    },
    excellentScoreMessage: {
      defaultMessage: 'Excellent',
      description: 'Excellent score message',
    },
    normalScoreMessage: {
      defaultMessage: 'Normal',
      description: 'Normal score message',
    },
    veryGoodScoreMessage: {
      defaultMessage: 'Very good',
      description: 'Very good score message',
    },
    privacyScoreTitle: {
      defaultMessage: 'Privacy Score',
      description: 'Privacy Score message',
    },
    utilityScoreTitle: {
      defaultMessage: 'Utility Score',
      description: 'Utility Score message',
    },
    inferenceScoreLabel: {
      defaultMessage: 'Inference Score',
      description: 'Inference Score message',
    },
    linkabilityScoreLabel: {
      defaultMessage: 'Linkability Score',
      description: 'Linkability Score message',
    },
    singlingOutScoreLabel: {
      defaultMessage: 'Singling Out Score',
      description: 'Singling Out Score message',
    },
    viewFullReportBtnText: {
      defaultMessage: 'View Full Report',
      description: 'View Full Report button text',
    },
    getReportErrorMessage: {
      defaultMessage: 'Could not open Synthetic Job Report',
      description: 'Get Report notification error text',
    },
    getReportOpeningInfoMessage: {
      defaultMessage: 'Opening Synthetic Job Report. Please wait...',
      description: 'Get Report notification info text',
    },
    scorecard: {
      defaultMessage: 'Scorecard',
      description: 'Tab label for scorecard tab',
    },
    review: {
      defaultMessage: 'Review',
      description: 'Tab label for review tab',
    },
    schema: {
      defaultMessage: 'Schema',
      description: 'Tab label for schema tab',
    },
    outputPreview: {
      defaultMessage: 'Output Preview',
      description: 'Output preview button label',
    },
  },
});
