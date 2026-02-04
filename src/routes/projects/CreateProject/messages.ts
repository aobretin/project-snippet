import { createMessages } from 'lib/createMessages';

const prefix = 'projects.createProject';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Create Project',
      description: 'Create Project title',
    },

    titleEdit: {
      defaultMessage: 'Edit Project',
      description: 'Edit Project title',
    },

    createButtonText: {
      defaultMessage: 'Create',
      description: 'Create button text',
    },

    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },

    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },

    nameRequired: {
      defaultMessage: 'Project name is required',
      description: 'Project name is required error message',
    },

    accessGroupsError: {
      defaultMessage: 'Access Groups are required',
      description: 'Access Groups are required error message',
    },

    projectNameLabel: {
      defaultMessage: 'Project Name',
      description: 'Project Name label',
    },

    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description label',
    },

    ownerLabel: {
      defaultMessage: 'Owner',
      description: 'Owner label',
    },

    groupsLabel: {
      defaultMessage: 'Group(s)',
      description: 'Groups label',
    },

    dataControllerLabel: {
      defaultMessage: 'Data Controller',
      description: 'Data Controller label',
    },

    recipientsLabel: {
      defaultMessage: 'Recipient(s)',
      description: 'Recipient(s) label',
    },

    jurisdictionLabel: {
      defaultMessage: 'Jurisdiction(s)',
      description: 'Jurisdiction(s) label',
    },

    useCaseLabel: {
      defaultMessage: 'Use Case(s)',
      description: 'Use Case(s) label',
    },

    tagsLabel: {
      defaultMessage: 'Tags',
      description: 'Tags label',
    },

    startDateLabel: {
      defaultMessage: 'Start Date',
      description: 'Start Date label',
    },

    editSuccessMessage: {
      defaultMessage: 'Successfully updated Project',
      description: 'Project update success message',
    },

    createSuccessMessage: {
      defaultMessage: 'Successfully created Project',
      description: 'Project creation success message',
    },

    networkErrorCreate: {
      defaultMessage: 'Could not create Project',
      description: 'Project Network Error Message',
    },

    networkErrorEdit: {
      defaultMessage: 'Could not edit Project',
      description: 'Project Network Error Message',
    },

    duplicateNameError: {
      defaultMessage: 'Could not create project. Document not unique.',
      description: 'Duplicate Project Name Error',
    },
  },
});
