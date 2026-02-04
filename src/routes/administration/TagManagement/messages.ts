import { createMessages } from 'lib/createMessages';

const prefix = 'administration.tagManagementTab';
export const messages = createMessages({
  prefix,
  messages: {
    networkErrorDownload: {
      defaultMessage: 'Could not export tags',
      description: 'Export error message',
    },
    export: {
      defaultMessage: 'Export',
      description: 'A label for the link that allows a user to export tags',
    },
    import: {
      defaultMessage: 'Import',
      description: 'A label for the link that allows a user to import tags',
    },
    importJson: {
      defaultMessage: 'Import JSON',
      description: 'A label for the link that allows a user to import json tags',
    },
    dataController: {
      defaultMessage: 'Data Controller',
      description: 'Data Controller category',
    },
    dataSourceIdentifier: {
      defaultMessage: 'Data Source Identifier',
      description: 'data source identifier category',
    },
    fieldName: {
      defaultMessage: 'Field Name',
      description: 'Field Name category',
    },
    fieldType: {
      defaultMessage: 'Field Type',
      description: 'Field Type category',
    },
    jurisdiction: {
      defaultMessage: 'Jurisdiction',
      description: 'jurisdiction category',
    },
    recipient: {
      defaultMessage: 'Recipient',
      description: 'Recipient category',
    },
    tag: {
      defaultMessage: 'General',
      description: 'general category',
    },
    useCase: {
      defaultMessage: 'Use Case',
      description: 'use case label',
    },
  },
});
