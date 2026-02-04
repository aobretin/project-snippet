import { createMessages } from 'lib/createMessages';

const prefix = 'governance.tagAssignmentRulesTab.addEditTagAssignmentRules';
export const messages = createMessages({
  prefix,
  messages: {
    addTagAssignmentRule: {
      defaultMessage: 'Add Tag Assignment Rule',
      description: 'Add Tag Assignment Rule',
    },
    editTagAssignmentRule: {
      defaultMessage: 'Edit Tag Assignment Rule',
      description: 'Edit Tag Assignment Rule',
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
      defaultMessage: 'Rule Name is required',
      description: 'Rule Name is required',
    },
    fieldTagsRequired: {
      defaultMessage: 'At least one field type tag is required',
      description: 'Field Names are required',
    },
    fieldNameRequired: {
      defaultMessage: 'At least one field name is required',
      description: 'Field Names are required',
    },
    tagNameLabel: {
      defaultMessage: 'Rule Name',
      description: 'Rule Name',
    },
    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description',
    },
    fieldTypeTagsLabel: {
      defaultMessage: 'Field Type Tags',
      description: 'Field Type Tags',
    },
    fieldTypeNamesLabel: {
      defaultMessage: 'Assign To',
      description: 'Field Type Names',
    },
    enabledLabel: {
      defaultMessage: 'Enabled',
      description: 'Enabled',
    },
    createSuccessMessage: {
      defaultMessage: 'Tag Assignment Rule created successfully',
      description: 'Tag Assignment Rule created successfully',
    },
    editSuccessMessage: {
      defaultMessage: 'Tag Assignment Rule updated successfully',
      description: 'Tag Assignment Rule updated successfully',
    },
    networkError: {
      defaultMessage: 'Could not create Tag Assignment Rule',
      description: 'Tag Assignment Rule Network Error Message',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not update Tag Assignment Rule',
      description: 'Tag Assignment Rule Network Error Message',
    },
  },
});
