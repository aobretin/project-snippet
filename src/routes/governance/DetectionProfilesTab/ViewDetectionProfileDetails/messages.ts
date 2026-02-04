import { createMessages } from 'lib/createMessages';

const prefix = 'governance.detectionProfilesTab.viewDetectionProfileDetails';
export const messages = createMessages({
  prefix,
  messages: {
    profile: {
      defaultMessage: 'Profile',
      description: 'Profile label',
    },
    approve: {
      defaultMessage: 'Approve',
      description: 'Approve button label',
    },
    unapprove: {
      defaultMessage: 'Unapprove',
      description: 'Unapprove button label',
    },
    reset: {
      defaultMessage: 'Reset',
      description: 'Reset button label',
    },
    saveChanges: {
      defaultMessage: 'Save Changes',
      description: 'Save changes button label',
    },
    sidebarTitle: {
      defaultMessage: 'About profile',
      description: 'Detection profile sidebar title',
    },
    sidebarExplainer: {
      defaultMessage:
        'Protect a dataset of customer information to perform analytics on it. Controlled relinking to take next best action.',
      description: 'Information displayed in the sidebar',
    },
    approved: {
      defaultMessage: 'Approved',
      description: 'Label for the approved chip',
    },
    notApproved: {
      defaultMessage: 'Not Approved',
      description: 'Label for the not approved chip',
    },
    profileId: {
      defaultMessage: 'Profile ID',
      description: 'Label for the profile id',
    },
    group: {
      defaultMessage: 'Set',
      description: 'Set label',
    },
    created: {
      defaultMessage: 'Created',
      description: 'Created label',
    },
    advancedSettings: {
      defaultMessage: 'Advanced Settings',
      description: 'Label for advanced settings collapsible panel',
    },
    testConfiguration: {
      defaultMessage: 'Test Configuration',
      description: 'Label for test configuration collapsible panel',
    },
    chunkSize: {
      defaultMessage: 'Chunk size',
      description: 'Chunk size label',
    },
    chunkOverlap: {
      defaultMessage: 'Chunk overlap',
      description: 'Chunk overlap label',
    },
    batchSize: {
      defaultMessage: 'Batch size',
      description: 'Batch size label',
    },
    requiredError: {
      defaultMessage: '{value} is required',
      description: 'Error message shown when a value is required',
    },
    minValueError: {
      defaultMessage: '{value} must be at least {min}',
      description: 'An error shown when the provided value is below the minimum',
    },
    maxValueError: {
      defaultMessage: '{value} must be less than or equal to {max}',
      description: 'An error shown when the provided value is above the maximum',
    },
    rangeError: {
      defaultMessage: '{value} must be between {min} and {max} (inclusive)',
      description: 'An error shown when the provided value is outside of the acceptable range',
    },
    entity: {
      defaultMessage: 'Entity',
      description: 'Entity column label',
    },
    entityDefinitions: {
      defaultMessage: 'Entity Definitions',
      description: 'Entity definitions column label',
    },
    threshold: {
      defaultMessage: 'Threshold',
      description: 'Threshold column label',
    },
    addEntity: {
      defaultMessage: 'Add Entity',
      description: 'Add entity button label',
    },
    updated: {
      defaultMessage: 'Detection profile "{name}" has been updated',
      description: 'Message that is shown in a toast when the detection profile is updated',
    },
    testTextLabel: {
      defaultMessage: 'Text',
      description: 'Label for the test text input',
    },
    testButtonText: {
      defaultMessage: 'Detect',
      description: 'Label for the test button',
    },
    testTextErrorMessage: {
      defaultMessage: 'Could not test detection profile config',
      description: 'Error message shown when testing detection profile fails',
    },
    detectedTextLabel: {
      defaultMessage: 'Detected text',
      description: 'Label for the detected text',
    },
    deleteDetectionProfile: {
      defaultMessage: 'Delete',
      description: 'Delete detection profile menu item text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete profile',
      description: 'Delete modal title',
    },
    deleteModalText: {
      defaultMessage: 'Are you sure you want to delete the profile? This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    profileDeleteSuccess: {
      defaultMessage: 'Profile successfully deleted',
      description: 'Profile delete success message',
    },
    profileDeleteError: {
      defaultMessage: 'Profile could not be deleted',
      description: 'Profile delete notification error text',
    },
    approvalStatusChangeSuccess: {
      defaultMessage: 'Detection Profile approval status changed successfully',
      description: 'Detection Profile approval status change success message',
    },
    approvalStatusChangeError: {
      defaultMessage: 'Detection Profile approval status could not be changed',
      description: 'Detection Profile approval status change error message',
    },
    editDetectionProfile: {
      defaultMessage: 'Edit',
      description: 'Label for button to edit the detection profile',
    },
    editDetectionProfileTooltip: {
      defaultMessage: 'An approved detection profile cannot be edited.',
      description: 'Tooltip text for disabled edit button.',
    },
    deleteDetectionProfileTooltip: {
      defaultMessage: 'An approved detection profile cannot be deleted.',
      description: 'Tooltip text for disabled delete button.',
    },
    patterns: {
      defaultMessage: 'Patterns',
      description: 'Patterns column header',
    },
    context: {
      defaultMessage: 'Context',
      description: 'Context column header',
    },
    values: {
      defaultMessage: 'Values',
      description: 'Values column header',
    },
    score: {
      defaultMessage: 'Score',
      description: 'Score column header',
    },
    atLeastOne: {
      defaultMessage: 'You must have at least one rule',
      description: 'Error message shown when the user does not have any rules',
    },
    contextRequired: {
      defaultMessage: 'Context is required',
      description: 'Error shown when the user has not added context',
    },
    entityDefinitionRequired: {
      defaultMessage: 'Entity definition is required',
      description: 'Error shown when the user has not added an entity definition',
    },
    entityDefinition: {
      defaultMessage: 'Entity definition',
      description: 'Placeholder for entity definition input',
    },
    entityNameRequired: {
      defaultMessage: 'Entity name is required',
      description: 'Error shown when the user has not input an entity name',
    },
    entityPlaceholder: {
      defaultMessage: 'ENTITY',
      description: 'Placeholder for entity name input',
    },
    patternRequired: {
      defaultMessage: 'Pattern is required',
      description: 'Error shown when the user has not input a pattern',
    },
    patterPlaceholder: {
      defaultMessage: 'Pattern',
      description: 'Placeholder for the pattern input',
    },
    scoreRequired: {
      defaultMessage: 'Score is required',
      description: 'Error shown when the user has not input a score',
    },
    betweenZeroAndOne: {
      defaultMessage: '{field} must be between 0.0 and 1.0 inclusive',
      description: 'Error message shown when the user provides invalid input',
    },
    numberRequired: {
      defaultMessage: '{field} must be a number',
      description: 'Error message shown when the user has provided a non-number input',
    },
    valueRequired: {
      defaultMessage: 'Values must include at least one value',
      description: 'Error message shown when the user has not provided any values',
    },
    valuesPlaceholder: {
      defaultMessage: 'Values (TAB or ENTER to add value)',
      description: 'Placeholder for the values input',
    },
    naturalLanguage: {
      defaultMessage: 'Natural Language',
      description: 'Tab Label',
    },
    regex: {
      defaultMessage: 'Regex',
      description: 'Tab label',
    },
    list: {
      defaultMessage: 'List',
      description: 'Tab label',
    },
    networkErrorDownload: {
      defaultMessage: 'Could not export Detection Profile Config',
      description: 'Export error message',
    },
    successDetectionProfileDownload: {
      defaultMessage: 'Successfully exported Detection Profile Config',
      description: 'Export success message',
    },
    successDetectionProfileImport: {
      defaultMessage: 'Successfully imported Detection Profile Config',
      description: 'Import success message',
    },
    networkErrorImport: {
      defaultMessage: 'Could not import Detection Profile Config',
      description: 'Import error message',
    },
    importModalTitle: {
      defaultMessage: 'Import Detection Profile Config',
      description: 'Import modal title',
    },
    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    importButtonText: {
      defaultMessage: 'Import',
      description: 'Import button label',
    },
    checkingFileMessage: {
      defaultMessage: 'Checking file...',
      description: 'Message shown when the file is being checked',
    },
    processingError: {
      defaultMessage: 'Processing Error',
      description: 'Message shown when the file is being checked',
    },
    processingErrorDescription: {
      defaultMessage: 'Please try again by uploading a different file.',
      description: 'Description shown when the file is being checked',
    },
    processingFileMessage: {
      defaultMessage: 'It may take a few minutes for the system to process your file',
      description: 'Message shown when the file is being checked',
    },
    retryButtonText: {
      defaultMessage: 'Retry Upload',
      description: 'Retry button label',
    },
  },
});
