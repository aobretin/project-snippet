import { createMessages } from 'lib/createMessages';

const prefix = 'administration.tagManagementTab.tagManagementList';
export const messages = createMessages({
  prefix,
  messages: {
    name: {
      defaultMessage: 'Tag name',
      description: 'Tag name label',
    },
    category: {
      defaultMessage: 'Category',
      description: 'Category Label',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete tag',
      description: 'Delete modal title',
    },
    deleteModalText: {
      defaultMessage: 'Are you sure you want to delete the tag? This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    tagDeleteSuccess: {
      defaultMessage: 'Tag successfully deleted',
      description: 'Tag delete success message',
    },
    tagDeleteError: {
      defaultMessage: 'Tag could not be deleted',
      description: 'Tag delete notification error text',
    },
  },
});
