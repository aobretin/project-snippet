import { createMessages } from 'lib/createMessages';
import { PseudonymType } from 'models/protrectionRuleSet';

const prefix = 'governance.protectionRulesTab.protectionRuleSetDetails';
export const messages = createMessages({
  prefix,
  messages: {
    about: {
      defaultMessage: 'About rule set',
      description: 'About rule set label',
    },
    createButton: {
      defaultMessage: 'Create new protection rule',
      description: 'Create button label',
    },
    created: {
      defaultMessage: 'Created',
      description: 'Number of Created protection rules label',
    },
    createParagraph: {
      defaultMessage: 'Click the button below to start',
      description: 'Instruction to create protection rule',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this Protection Rule Set. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete Protection Rule Set',
      description: 'Delete modal title',
    },
    deleteRuleSet: {
      defaultMessage: 'Delete',
      description: 'Delete rule set menu item text',
    },
    disabledTooltipText: {
      defaultMessage: 'This protection rule set cannot be deleted. It is currently in use.',
      description: 'Disabled Text for tooltip',
    },
    editRuleSet: {
      defaultMessage: 'Edit set',
      description: 'Edit rule set menu item text',
    },
    enabled: {
      defaultMessage: 'Enabled',
      description: 'Number of Enabled protection rules label',
    },
    fieldTypeTags: {
      defaultMessage: 'Field type tag(s)',
      description: 'Field type tags label',
    },
    jurisdictions: {
      defaultMessage: 'Jurisdiction(s)',
      description: 'Jurisdictions label',
    },
    newRuleButton: {
      defaultMessage: 'New rule',
      description: 'Create new rule button',
    },
    no: {
      defaultMessage: 'No',
      description: 'Text for no table cells',
    },
    none: {
      defaultMessage: 'None',
      description: 'A message shown when there is no pseudonymization',
    },
    noProtectionRules: {
      defaultMessage: 'No Protection rules created yet',
      description: 'No protection rules message',
    },
    pseudonymization: {
      defaultMessage: 'Pseudonymization',
      description: 'Pseudonymization label',
    },
    ruleSetDeleteSuccess: {
      defaultMessage: 'Protection Rule Set successfully deleted',
      description: 'Protection Rule Set delete success message',
    },
    ruleSetDeleteError: {
      defaultMessage: 'Protection Rule Set could not be deleted',
      description: 'Protection Rule Set delete notification error text',
    },
    ruleName: {
      defaultMessage: 'Rule name',
      description: 'Rule name label',
    },
    rules: {
      defaultMessage: 'Rules',
      description: 'Rules label',
    },
    ruleSet: {
      defaultMessage: 'Rule set',
      description: 'Rule set label',
    },
    transformation: {
      defaultMessage: 'Transformation',
      description: 'Transformation label',
    },
    useCases: {
      defaultMessage: 'Use case(s)',
      description: 'Use cases label',
    },
    yes: {
      defaultMessage: 'Yes',
      description: 'Text for yes table cells',
    },
    [PseudonymType.Associative]: {
      defaultMessage: 'Associative Relinkable only',
      description: 'A human readable description of the pseudonymization type',
    },
    [PseudonymType.AssociativeReversible]: {
      defaultMessage: 'Associative Relinkable & Reversible',
      description: 'A human readable description of the pseudonymization type',
    },
    [PseudonymType.Random]: {
      defaultMessage: 'Random Relinkable only',
      description: 'A human readable description of the pseudonymization type',
    },
    [PseudonymType.RandomReversible]: {
      defaultMessage: 'Random Relinkable & Reversible',
      description: 'A human readable description of the pseudonymization type',
    },
  },
});
