import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwins.create';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'New Variant Twin',
      description: 'New Variant Twin card title',
    },
    titleEdit: {
      defaultMessage: 'Edit Variant Twin',
      description: 'Edit Variant Twin card title',
    },
    description: {
      defaultMessage: 'Provide some details and choose an approach to get started.',
      description:
        'The card description that is shown when the user begins the new variant twin workflow',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button',
    },
    create: {
      defaultMessage: 'Create',
      description: 'Create button label',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button label',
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
    chooseApproach: {
      defaultMessage: 'Choose Approach',
      description: 'Heading for the section where the user chooses the job strategy',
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
    editSuccessMessage: {
      defaultMessage: 'Variant Twin updated successfully',
      description: 'Variant Twin updated successfully',
    },
    networkError: {
      defaultMessage: 'Could not create Variant Twin',
      description: 'Variant Twin Network Error Message',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not update Variant Twin',
      description: 'Variant Twin Network Error Message',
    },
  },
});
