import { createMessages } from 'lib/createMessages';

const prefix = 'governance.tagAssignmentRulesTab.tagAssignmentRulesList';
export const messages = createMessages({
  prefix,
  messages: {
    description: {
      defaultMessage: 'Description',
      description: 'Description Label',
    },

    enabled: {
      defaultMessage: 'Enabled',
      description: 'Enabled Label',
    },

    exportTagAssignmentRule: {
      defaultMessage: 'Export',
      description: 'Export Label',
    },

    fieldName: {
      defaultMessage: 'Field Name',
      description: 'Field name Label',
    },

    fieldTags: {
      defaultMessage: 'Field Type Tags',
      description: 'Field type tags Label',
    },

    importTagAssignmentRule: {
      defaultMessage: 'Import',
      description: 'A label for the button that allows the user to import tag assignment rules',
    },

    name: {
      defaultMessage: 'Rule Name',
      description: 'A label for the protection rule name column',
    },

    no: {
      defaultMessage: 'No',
      description: 'Shown when the tag assignment rule is disabled',
    },

    yes: {
      defaultMessage: 'Yes',
      description: 'Shown when the tag assignment rule is enabled',
    },

    networkErrorDownload: {
      defaultMessage: 'Could not export tag assignment rules',
      description: 'Export error message',
    },

    noTagAssignmentRulesMessage: {
      defaultMessage: 'No tag assignment rules found',
      description: 'Tag Assignment Rules tab, empty table message.',
    },

    notAuthorizedBody: {
      defaultMessage: 'You are not authorized to perform this action',
      description:
        'The text for an error dialog that is shown if the user does not have permission to toggle actions',
    },

    notAuthorizedHeader: {
      defaultMessage: 'Not authorized',
      description:
        'The header for an error dialog that is shown if the user does not have permission to toggle actions',
    },

    unknownErrorBody: {
      defaultMessage: 'There was a problem while trying to toggle this action',
      description:
        'The text for an error dialog that is shown for an unexpected error while toggling privacy actions',
    },

    unknownErrorHeader: {
      defaultMessage: 'Unknown error',
      description:
        'The header for an error dialog that is shown for an unexpected error while toggling privacy actions',
    },

    deleteModalTitle: {
      defaultMessage: 'Delete Tag Assignment Rule',
      description: 'Delete modal title',
    },

    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this Tag Assignment Rule. This action cannot be undone.',
      description: 'Delete modal text',
    },

    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },

    ruleDeleteSuccess: {
      defaultMessage: 'Tag Assignment Rule successfully deleted',
      description: 'Tag Assignment Rule delete success message',
    },

    ruleDeleteError: {
      defaultMessage: 'Tag Assignment Rule could not be deleted',
      description: 'Tag Assignment Rule delete notification error text',
    },
  },
});
