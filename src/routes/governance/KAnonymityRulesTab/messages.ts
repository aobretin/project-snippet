import { createMessages } from 'lib/createMessages';

const prefix = 'KAnonymityRules';

export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'K-Anonymity Rules',
      description: 'K-Anonymity Rules title',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    addRule: {
      defaultMessage: 'Add rule',
      description: 'Add Rule button text',
    },
    minimumThresholdLabel: {
      defaultMessage: 'Minimum Threshold',
      description: 'Minimum threshold label',
    },
    useCasesLabel: {
      defaultMessage: 'Use Case(s)',
      description: 'Use cases label',
    },
    fieldTypeLabel: {
      defaultMessage: 'Field Type Tags',
      description: 'Field Type Tags label',
    },
    kAnonymityThresholdRequiredError: {
      defaultMessage: 'K-anonymity threshold is required',
      description: 'K-anonymity threshold is required error',
    },
    kAnonymityThresholdIntegerError: {
      defaultMessage: 'K-anonymity threshold must be an integer',
      description: 'K-anonymity threshold must be an integer error',
    },
    kAnonymityThresholdPositiveError: {
      defaultMessage: 'K-anonymity threshold must be a positive number',
      description: 'K-anonymity threshold must be a positive number error',
    },
    kAnonymityThresholdMaxError: {
      defaultMessage:
        'Values higher than {v} are too large to fit in memory. Please choose a smaller value.',
      description: 'K-anonymity threshold max length error',
    },
    kAnonymityThresholdMinError: {
      defaultMessage:
        'Values lower than {v} are not allowed, in accordance with the K-anonymity Threshold Rule',
      description: 'K-anonymity threshold min length error',
    },
    kAnonymityThresholdUseCasesError: {
      defaultMessage: 'K-anonymity rule Use Case must have at least one tag',
      description: 'K-anonymity threshold use cases error',
    },
    networkError: {
      defaultMessage: 'Could not update K-anonymity Rules',
      description: 'K-anonymity Rules Network Error Message',
    },
    kAnonymityRulesSuccessUpdate: {
      defaultMessage: 'Successfully updated K-anonymity Rules',
      description: 'K-anonymity Rules update success message',
    },
    successImportedKRuleMessage: {
      defaultMessage: 'Successfully imported K-Anonymity rules',
      description: 'K-Anonymity rule import success message',
    },
    networkErrorDownload: {
      defaultMessage: 'Could not export K-Anonymity rules',
      description: 'Export error message',
    },
    fieldRuleLabel: {
      defaultMessage: 'Field Rule',
      description: 'Field Rule label',
    },
    fieldRuleDescription: {
      defaultMessage: 'Require K-Anonymity Scoring for any field with any of the following tags:',
      description: 'Field Rule description',
    },
    thresholdRuleLabel: {
      defaultMessage: 'Threshold Rule',
      description: 'Threshold Rule label',
    },
    thresholdRuleDescription: {
      defaultMessage: 'Set a global minimum allowed K-Anonymity Threshold value for this instance:',
      description: 'Threshold Rule description',
    },
    thresholdOverrideLabel: {
      defaultMessage: 'Threshold Override',
      description: 'Threshold Override label',
    },
    thresholdOverrideDescription: {
      defaultMessage: 'Override the threshold rule via use case and global minimum',
      description: 'Threshold Override description',
    },
  },
});
