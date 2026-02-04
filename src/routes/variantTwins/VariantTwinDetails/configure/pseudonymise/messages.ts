import { createMessages } from 'lib/createMessages';
import { PseudonymType } from 'models/protrectionRuleSet';

const prefix = 'variantTwin.details.configure.pseudonymize';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Configure Output',
      description: 'Header title',
    },
    subtitle: {
      defaultMessage:
        'Use the table below to configure the protections for the fields you want included in the output.',
      description: 'Header subtitle',
    },
    source: {
      defaultMessage: 'Dataset',
      description: 'Source column header',
    },
    input: {
      defaultMessage: 'Input field name',
      description: 'Input column header',
    },
    output: {
      defaultMessage: 'Output field name',
      description: 'Output column header',
    },
    outputPreview: {
      defaultMessage: 'Preview Output',
      description: 'Preview outbut button text',
    },
    protectionRule: {
      defaultMessage: 'Protection rule applied',
      description: 'Protection rule column header',
    },
    transformation: {
      defaultMessage: 'Transformation',
      description: 'Transformation column header',
    },
    kScored: {
      defaultMessage: 'K-Scored',
      description: 'K-Scored column header',
    },
    pseudonymization: {
      defaultMessage: 'Pseudonymization',
      description: 'Pseudonymization column header',
    },
    none: {
      defaultMessage: 'None',
      description: 'A message shown when there is no pseudonymization',
    },
    noRule: {
      defaultMessage: 'No rule selected',
      description: 'A message shown when there is no protection rule applied',
    },
    searchLabel: {
      defaultMessage: 'Search',
      description: 'Search label',
    },
    yes: {
      defaultMessage: 'Yes',
      description: 'Text for yes table cells',
    },
    no: {
      defaultMessage: 'No',
      description: 'Text for no table cells',
    },
    fieldNameLabel: {
      defaultMessage: 'Field Name',
      description: 'Field name label',
    },
    inputFieldSourceDropdownLabel: {
      defaultMessage: 'Input field source',
      description: 'Input field source dropdown label',
    },
    addFieldModalTitle: {
      defaultMessage: 'Add Multiple Fields',
      description: 'Title for add fields modal',
    },
    addFieldText: {
      defaultMessage: 'Add Field',
      description: 'Text for add field button',
    },
    cancelBtnLabel: {
      defaultMessage: 'Cancel',
      description: 'Text for cancel button',
    },
    addBtnLabel: {
      defaultMessage: 'Add',
      description: 'Text for add button',
    },
    autoConfigureSuccessNotification: {
      defaultMessage: 'Fields added successfully',
      description: 'Notification message for successful field addition',
    },
    autoConfigureErrorNotification: {
      defaultMessage: 'Could not add fields',
      description: 'Notification message for error field addition',
    },
    deleteTransformationSuccess: {
      defaultMessage: 'Transformation deleted successfully',
      description: 'Notification message for successful transformation deletion',
    },
    deleteTransformationError: {
      defaultMessage: 'Could not delete transformation',
      description: 'Notification message for error transformation deletion',
    },
    originalVariantTwinLabel: {
      defaultMessage: 'Original Variant Twin',
      description: 'Original Variant Twin label',
    },
    originalProjectLabel: {
      defaultMessage: 'Original Project',
      description: 'Original Project label',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this transformation. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete Transformation',
      description: 'Delete modal title',
    },
    deleteButtonLabel: {
      defaultMessage: 'Confirm',
      description: 'Delete button label',
    },
    riskScore: {
      defaultMessage: 'Risk score',
      description: 'The column header for the risk score column',
    },
    unknown: {
      defaultMessage: 'Unknown',
      description: 'A message that is shown when the risk score is not known',
    },
    [PseudonymType.Associative]: {
      defaultMessage: 'Associative Relinkable only',
      description: 'A human readable description of the pseudonymization type',
    },
    [PseudonymType.Random]: {
      defaultMessage: 'Random Relinkable only',
      description: 'A human readable description of the pseudonymization type',
    },
    [PseudonymType.AssociativeReversible]: {
      defaultMessage: 'Associative Relinkable & Reversible',
      description: 'A human readable description of the pseudonymization type',
    },
    [PseudonymType.RandomReversible]: {
      defaultMessage: 'Random Relinkable & Reversible',
      description: 'A human readable description of the pseudonymization type',
    },
  },
});
