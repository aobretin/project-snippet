import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionRulesTab.protectionRuleDetails';
export const messages = createMessages({
  prefix,
  messages: {
    about: {
      defaultMessage: 'About protection rule',
      description: 'About rule label',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    closeButton: {
      defaultMessage: 'Close',
      description: 'Close button text',
    },
    configurationTitle: {
      defaultMessage: 'Configuration',
      description: 'Configuration title',
    },
    created: {
      defaultMessage: 'Created',
      description: 'Created label',
    },
    delete: {
      defaultMessage: 'Delete',
      description: 'Delete label',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this Protection Rule. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete Protection Rule',
      description: 'Delete modal title',
    },
    description: {
      defaultMessage: 'Description',
      description: 'Description label',
    },
    disabledTooltipText: {
      defaultMessage: 'This protection rule cannot be deleted. It is currently in use.',
      description: 'Disabled Text for tooltip',
    },
    edit: {
      defaultMessage: 'Edit',
      description: 'Edit label',
    },
    editNetworkError: {
      defaultMessage: 'Could not update Rule',
      description: 'Protection Rule  edit Network Error Message',
    },
    editSuccessMessage: {
      defaultMessage: 'Successfully updated Rule',
      description: 'Protection Rule edit success message',
    },
    editTitle: {
      defaultMessage: 'Edit Protection Rule',
      description: 'Edit protection rule modal title',
    },
    enabled: {
      defaultMessage: 'Enabled',
      description: 'Enabled label',
    },
    fieldTypeTags: {
      defaultMessage: 'Restricted to field type tags',
      description: 'Restricted to field type tags',
    },
    jurisdictions: {
      defaultMessage: 'Restricted to jurisdictions',
      description: 'Restricted to jurisdictions label',
    },
    name: {
      defaultMessage: 'Name',
      description: 'Name label',
    },
    nameRequired: {
      defaultMessage: 'Rule Name is required',
      description: 'Rule Name is required',
    },
    protectionRule: {
      defaultMessage: 'Protection Rule',
      description: 'Protection Rule chip',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    saveButton: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    useCases: {
      defaultMessage: 'Restricted to use cases',
      description: 'Restricted to  use cases',
    },
  },
});
