import { VariantTwinApproach } from 'api-gen/api';
import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details';
export const messages = createMessages({
  prefix,
  messages: {
    licenseExceedText: {
      defaultMessage: 'You have reached the current limit of your license.',
      description: 'License limit exceeded text',
    },
    approveButton: {
      defaultMessage: 'Approve ({count} columns)',
      description: 'Approve button label',
    },
    unapproveButton: {
      defaultMessage: 'Unapprove',
      description: 'Unapprove button label',
    },
    approvedLabel: {
      defaultMessage: 'Approved',
      description: 'Approve label',
    },
    startButton: {
      defaultMessage: 'Start',
      description: 'Start button label',
    },
    startButtonRunning: {
      defaultMessage: 'Creating Variant Twin',
      description: 'Start button running label',
    },
    stopProcessButton: {
      defaultMessage: 'Stop process',
      description: 'Stop process button label',
    },
    sidebarTitle: {
      defaultMessage: 'About job',
      description: 'About job sidebar title',
    },
    projectLabel: {
      defaultMessage: 'Project',
      description: 'Project label',
    },
    jobTypeLabel: {
      defaultMessage: 'Job type',
      description: 'Job Type label',
    },
    groupsLabel: {
      defaultMessage: 'Group(s)',
      description: 'Group(s) label',
    },
    approachLabel: {
      defaultMessage: 'Approach',
      description: 'Approach label',
    },
    idLabel: {
      defaultMessage: 'ID',
      description: 'ID label',
    },
    recipientLabel: {
      defaultMessage: 'Recipient(s)',
      description: 'Recipient label',
    },
    datasetLabel: {
      defaultMessage: 'Dataset',
      description: 'Dataset label',
    },
    numberOfRecordsLabel: {
      defaultMessage: 'Number of records',
      description: 'Number of records label',
    },
    tagsLabel: {
      defaultMessage: 'Tag(s)',
      description: 'Tags label',
    },
    analyzeTabs: {
      defaultMessage: 'Analyze',
      description: 'Analyze tabs',
    },
    configureTabs: {
      defaultMessage: 'Configure',
      description: 'Configure tabs',
    },
    auditTabs: {
      defaultMessage: 'Audit',
      description: 'Audit tabs',
    },
    resultTabs: {
      defaultMessage: 'Result',
      description: 'Result tabs',
    },
    editMenuText: {
      defaultMessage: 'Edit',
      description: 'Edit menu text',
    },
    deleteMenuText: {
      defaultMessage: 'Delete job',
      description: 'Delete variant twin menu text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete Variant Twin',
      description: 'Delete modal title',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this Variant Twin. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    startJobModalTitle: {
      defaultMessage: 'Start Variant Twin Job',
      description: 'Start variant twin modal title',
    },
    startJobModalText: {
      defaultMessage:
        'Performing this action will delete the current result and start over. This cannot be undone. Are you sure?',
      description: 'Start variant twin modal text',
    },
    startButtonLabel: {
      defaultMessage: 'Start',
      description: 'Start button label',
    },
    variantTwinDeleteSuccess: {
      defaultMessage: 'Variant Twin successfully deleted',
      description: 'Variant twin delete success message',
    },
    variantTwinDeleteError: {
      defaultMessage: 'Variant Twin could not be deleted',
      description: 'Variant twin delete notification error text',
    },
    variantTwinStartSuccess: {
      defaultMessage: 'Variant Twin successfully started',
      description: 'Variant twin start success message',
    },
    variantTwinStartError: {
      defaultMessage: 'Variant Twin could not be started',
      description: 'Variant twin start notification error text',
    },
    variantTwinStopSuccess: {
      defaultMessage: 'Variant Twin successfully stopped',
      description: 'Variant twin stop success message',
    },
    approvalStatusChangeSuccess: {
      defaultMessage: 'Variant Twin approval status changed successfully',
      description: 'Variant twin approval status change success message',
    },
    approvalStatusChangeError: {
      defaultMessage: 'Variant Twin approval status could not be changed',
      description: 'Variant twin approval status change error message',
    },
    variantTwinStopError: {
      defaultMessage: 'Variant Twin could not be stopped',
      description: 'Variant twin stop notification error text',
    },
    [VariantTwinApproach.Synthetic]: {
      defaultMessage: 'Synthesize',
      description: 'Synthetic variant twin type',
    },
    [VariantTwinApproach.Simulate]: {
      defaultMessage: 'Simulate',
      description: 'Simulate variant twin type',
    },
    [VariantTwinApproach.Pseudonymized]: {
      defaultMessage: 'Pseudonymize',
      description: 'Pseudonymize variant twin type',
    },
    variantTwinDraft: {
      defaultMessage: 'Draft',
      description: 'Variant twin draft status',
    },
    variantTwinStopped: {
      defaultMessage: 'Stopped',
      description: 'Variant twin stopped status',
    },
    variantTwinProcessing: {
      defaultMessage: 'Processing',
      description: 'Variant twin processing status',
    },
    variantTwinCompleted: {
      defaultMessage: 'Completed',
      description: 'Variant twin completed status',
    },
    variantTwinFailed: {
      defaultMessage: 'Failed',
      description: 'Variant twin failed status',
    },
    export: {
      defaultMessage: 'Export',
      description: 'Export button label',
    },
    exportTabs: {
      defaultMessage: 'Exports',
      description: 'Export tabs',
    },
    riskScoreTitle: {
      defaultMessage: 'Risk Score',
      description: 'Risk score modal title',
    },
    averageRisk: {
      defaultMessage: 'Average Risk',
      description: 'Average risk label',
    },
    cumulativeRisk: {
      defaultMessage: 'Cumulative Risk',
      description: 'Cumulative risk label',
    },
    individualFieldScores: {
      defaultMessage: 'Individual Field Scores',
      description: 'Label for individual field scores',
    },
    howToLower: {
      defaultMessage: 'How to lower risk scores',
      description: 'Title for how to lower risk scores section',
    },
    unknown: {
      defaultMessage: 'Unknown',
      description: '?',
    },
    close: {
      defaultMessage: 'Close',
      description: 'Label for the close button',
    },
    averageRiskDescription: {
      defaultMessage:
        "Average Risk is calculated based on the Risk Score Profile configured for the system instance by fields identified by field-type tags and associated transformations. Categories, thresholds, and colors are set in the Risk Score Profile. The selected transformer's score is indicated by the white bar.",
      description: 'Explanation of the average risk metric',
    },
    cumulativeRiskDescription: {
      defaultMessage:
        "Cumulative Risk is calculated based on the sum of all fields within the transformer based on configurations set in the Risk Score Profile by field-type tags and associated transformations and also set categories, thresholds, and colors. The selected transformer's score is indicated by the white bar.",
      description: 'Explanation of the cumulative risk metric',
    },
    numberOfFields: {
      defaultMessage: '# of {category} risk fields',
      description: 'indicates how many fields exist in a risk category',
    },
    riskScoreTip1: {
      defaultMessage: 'Enable pseudonymization on fields where the feature is turned off',
      description: 'A tip to help the user lower their risk score',
    },
    riskScoreTip2: {
      defaultMessage:
        'Change a Copy transformation to some other type (e.g., bin, mask, scale, multiply)',
      description: 'A tip to help the user lower their risk score',
    },
    riskScoreTip3: {
      defaultMessage:
        'Determine if your use case could support a higher K-Anonymity threshold value',
      description: 'A tip to help the user lower their risk score',
    },
    riskScoreTip4: {
      defaultMessage: 'Evaluate the feasibility of pseudonymizing field names',
      description: 'A tip to help the user lower their risk score',
    },
    riskScoreTip5: {
      defaultMessage: 'Concatenate field values to lower low cardinality risk',
      description: 'A tip to help the user lower their risk score',
    },
    copiedToClipboard: {
      defaultMessage: 'Variant Twin ID has been copied to clipboard',
      description: 'Message displayed when the user copies text to the clipboard',
    },
    failedToCopyToClipboard: {
      defaultMessage: 'Failed to copy Variant Twin ID to clipboard',
      description: 'Message displayed when the user fails to copy text to the clipboard',
    },
  },
});
