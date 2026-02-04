import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwins.relink';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Relink Variant Twin',
      description: 'Relink Variant Twin card title',
    },
    step1Description: {
      defaultMessage: 'Step 1/2. Provide some details and choose an approach to get started.',
      description:
        'The card description that is shown when the user begins the relink variant twin workflow',
    },
    step2Description: {
      defaultMessage: 'Step 2/2. Configure mapping.',
      description:
        'The card description that is shown when the user gets to step 2 of the relink variant twin workflow',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button',
    },
    next: {
      defaultMessage: 'Next',
      description: 'Next button label',
    },
    create: {
      defaultMessage: 'Create',
      description: 'Create button label',
    },
    back: {
      defaultMessage: 'Back',
      description: 'Back button label',
    },
    jobName: {
      defaultMessage: 'Job name',
      description: 'Job name',
    },
    jobDescription: {
      defaultMessage: 'Description',
      description: 'Job Description',
    },
    configProfile: {
      defaultMessage: 'Configuration profile',
      description: 'Configuration profile',
    },
    ownerLabel: {
      defaultMessage: 'Owner',
      description: 'Owner label',
    },
    speedProfile: {
      defaultMessage: 'Optimize for speed',
      description: 'optimize for speed',
    },
    accuracyProfile: {
      defaultMessage: 'Optimize for accuracy',
      description: 'optimize for accuracy',
    },
    customProfile: {
      defaultMessage: 'Upload configuration file',
      description: 'upload configuration file',
    },
    sourceType: {
      defaultMessage: 'Source type',
      description: 'source type',
    },
    about: {
      defaultMessage: 'About project',
      description: 'Title for project information section',
    },
    information: {
      defaultMessage: 'Job Information',
      description: 'Job Information',
    },
    inputDataset: {
      defaultMessage: 'Input Dataset',
      description: 'Heading for the section where the user configured their input dataset',
    },
    startDateLabel: {
      defaultMessage: 'Start Date',
      description: 'Start Date label',
    },
    groupsLabel: {
      defaultMessage: 'Group(s)',
      description: 'Group(s) label',
    },
    recipientLabel: {
      defaultMessage: 'Recipient',
      description: 'Recipient label',
    },
    jurisdictionLabel: {
      defaultMessage: 'Jurisdiction',
      description: 'Jurisdiction label',
    },
    useCaseLabel: {
      defaultMessage: 'Use Case',
      description: 'Use Case label',
    },
    dataControllerLabel: {
      defaultMessage: 'Data Controller',
      description: 'Data Controller label',
    },
    tagsLabel: {
      defaultMessage: 'Tags',
      description: 'Tags label',
    },
    requiredSourceError: {
      defaultMessage: 'Source is required',
      description: 'Source is required',
    },
    requiredNameError: {
      defaultMessage: 'Job name is required',
      description: 'Job name is required',
    },
    requiredRddidFieldError: {
      defaultMessage: 'Rddid field name is required',
      description: 'Rddid field name is required',
    },
    requiredRddidValueError: {
      defaultMessage: 'Rddid value is required',
      description: 'Rddid value is required',
    },
    requiredOriginalDataSetIdError: {
      defaultMessage: 'Dataset is required',
      description: 'Dataset is required',
    },
    requiredOriginalVariantTwinIdError: {
      defaultMessage: 'Variant Twin is required',
      description: 'Variant Twin is required',
    },
    createSuccessMessage: {
      defaultMessage: 'Relinked Variant Twin created successfully',
      description: 'Relinked  Variant Twin created successfully',
    },
    networkError: {
      defaultMessage: 'Could not create Variant Twin',
      description: 'Variant Twin Network Error Message',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not update Variant Twin',
      description: 'Variant Twin Network Error Message',
    },
    configureMapping: {
      defaultMessage: 'Configure mapping',
      description: 'Configure mapping',
    },
    rddidLookup: {
      defaultMessage: 'Lookup by RDDID',
      description: 'Lookup by RDDID',
    },
    rddidRetrieve: {
      defaultMessage: 'Retrieve RDDID from input data',
      description: 'Retrieve RDDID from input data',
    },
    rddidValue: {
      defaultMessage: 'RDDID value',
      description: 'RDDID value',
    },
    rddidField: {
      defaultMessage: 'Field containing RDDIDs',
      description: 'Field containing RDDIDs',
    },
    selectVT: {
      defaultMessage: 'Select original Variant Twin',
      description: 'Select original Variant Twin',
    },
    originalDS: {
      defaultMessage: 'Original data source',
      description: 'Original data source',
    },
    originalVT: {
      defaultMessage: 'Original Variant Twin',
      description: 'Original Variant Twin',
    },
  },
});
