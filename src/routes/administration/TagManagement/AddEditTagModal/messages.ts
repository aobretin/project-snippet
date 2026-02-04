import { createMessages } from 'lib/createMessages';

const prefix = 'administration.tagManagementTab.addEditTagModal';
export const messages = createMessages({
  prefix,
  messages: {
    addTagTitle: {
      defaultMessage: 'Add new tag',
      description: 'Add Tag modal title',
    },
    editTagTitle: {
      defaultMessage: 'Edit tag',
      description: 'Edit Tag modal title',
    },
    tagNameLabel: {
      defaultMessage: 'Tag name',
      description: 'Tag name label',
    },
    tagNameRequired: {
      defaultMessage: 'Tag name is required',
      description: 'Tag name required error message',
    },
    categoryLabel: {
      defaultMessage: 'Category',
      description: 'Category label',
    },
    saveBtnText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    cancelBtnText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    createSuccessMessage: {
      defaultMessage: 'Tag successfully created',
      description: 'Tag create success message',
    },
    editSuccessMessage: {
      defaultMessage: 'Tag successfully edited',
      description: 'Tag edit success message',
    },
    networkError: {
      defaultMessage: 'Could not create Tag.',
      description: 'Network error message',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not edit Tag.',
      description: 'Network error message',
    },
    editCategoryHint: {
      defaultMessage: 'This tag is in use and the category cannot be modified',
      description: 'Edit category hint',
    },
  },
});
