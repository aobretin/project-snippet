import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionRulesTab.createProtectionRule';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Create New Rule',
      description: 'Create protection rule title',
    },
    stepOneSubtitle: {
      defaultMessage: 'Step 1/2 - Define Rule',
      description: 'Create protection rule subtitle',
    },
    stepTwoSubtitle: {
      defaultMessage: 'Step 2/2 - Configure rule',
      description: 'Create protection rule step 2 subtitle',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    back: {
      defaultMessage: 'Back',
      description: 'Back button label',
    },
    next: {
      defaultMessage: 'Next',
      description: 'Next button label',
    },
    pseudonymize: {
      defaultMessage: 'Pseudonymize',
      description: 'Pseudonymize label',
    },
    ruleName: {
      defaultMessage: 'Rule name*',
      description: 'Rule name placeholder',
    },
    description: {
      defaultMessage: 'Description',
      description: 'Description placeholder',
    },
    jurisdictions: {
      defaultMessage: 'Restricted to jurisdictions',
      description: 'Jurisdictions placeholder',
    },
    useCases: {
      defaultMessage: 'Restricted to use cases',
      description: 'Use cases placeholder',
    },
    fieldTypes: {
      defaultMessage: 'Restricted to field type tags',
      description: 'Field types placeholder',
    },
    pseudonymType: {
      defaultMessage: 'Pseudonym type',
      description: 'Pseudonym type label',
    },
    pseudonymTypeInfo: {
      defaultMessage:
        'Associative pseudonyms are deterministic and will be the same for a given combination of the same key, input value, and data type.{br}{br}Random pseudonyms are globally unique, random tokens.',
      description: 'Pseudonym type info popover line 1',
    },
    associative: {
      defaultMessage: 'Associative',
      description: 'Associative label',
    },
    random: {
      defaultMessage: 'Random',
      description: 'Random label',
    },
    reversibility: {
      defaultMessage: 'Reversibility',
      description: 'Reversibility label',
    },
    reversibilityInfo: {
      defaultMessage:
        'Whichever option is selected, pseudonyms can be relinked via R-DDIDs using a Data Transformer, if relinking is enabled.{br}{br}The Reversible option enables pseudonyms to be directly reversed back to the original value using the Reverse Pseudonym tool within the Data Embassy web application for authorized users. Formatting the pseudonyms is not allowed if this option is selected.',
      description: 'Reversibility info',
    },
    relinkable: {
      defaultMessage: 'Relinkable Only',
      description: 'Relinkable label',
    },
    reversible: {
      defaultMessage: 'Reversible and Relinkable',
      description: 'Reversible and Reversibility label',
    },
    optimizeFor: {
      defaultMessage: 'Optimize For',
      description: 'Optimize for label',
    },
    optimizeForLine: {
      defaultMessage:
        "Protection: Uses a lookup approach to reversal, resulting in stronger protection and more configuration options since the pseudonyms can't be directly computationally reversed and the pseudonyms always result in the same length, regardless of input length.{br}{br}Storage: Uses a computational reversal approach, resulting in lower storage requirements and faster retrieval since the pseudonyms are not stored in a lookup table.",
      description: 'Optimize for tooltip',
    },
    storage: {
      defaultMessage: 'Storage',
      description: 'Storage label',
    },
    protection: {
      defaultMessage: 'Protection',
      description: 'Protection label',
    },
    generationMethod: {
      defaultMessage: 'Generation Method',
      description: 'Generation Method label',
    },
    generationMethodInfo: {
      defaultMessage:
        'Random: Generates a new, completely random pseudonym for each unique value in the column, resulting in stronger protection.{br}{br}Key-Based: Generates pseudonyms from a user-defined initialization value, enabling referential integrity with other Variant Twins, if desired.',
      description: 'Generation method info',
    },
    keyBased: {
      defaultMessage: 'Key-based',
      description: 'Key-based label',
    },
    prefix: {
      defaultMessage: 'Prefix',
      description: 'Prefix label',
    },
    blockSize: {
      defaultMessage: 'Block size (bytes)',
      description: 'Block size label',
    },
    format: {
      defaultMessage: 'Format',
      description: 'Format label',
    },
    formatInfo1: {
      defaultMessage:
        'By default, if the FORMAT field is left blank, then a 128 character pseudonym will be generated to replace the source data value. If downstream processes require this field to have a specific format, or if you simply require shorter pseudonyms, the FORMAT option allows you to specify \'Format Preserving Pseudonyms\'. Note that when a format is specified, the prefix value is ignored. Specify format using the tokens (format specifiers) listed below. If a PREFIX and FORMAT are required, then enter the prefix in the FORMAT field, for example AgeRange-%C%d%C%d%C%d{br}{br}Format Specifiers{br}{br}%d decimal digit between 0 and 9{br}%x hexadecimal digit between 0 and f{br}%c lower case character{br}%C upper case character{br}%s lower/upper case alpha character{br}%w lower/upper case character or integer digit{br}{br}Example: A currency field for U.S. dollar amounts can be forced to generate value like "$939409.67" using the format specification "$%d%d%d%d%d%d.%d%d".',
      description: 'Helper text for the format field',
    },
    formatInfo2: {
      defaultMessage: 'FormatInfo1',
      description: 'Helper text for the format field',
    },
    formatInfo3: {
      defaultMessage: 'FormatInfo1',
      description: 'Helper text for the format field',
    },
    nameTaken: {
      defaultMessage: 'The name "{name}" has already been used.',
      description:
        'A validation error that is shown when the protection rule name has already been used',
    },
    maxNameError: {
      defaultMessage: 'Name length should be max 255 characters',
      description: 'Name field max error',
    },
    fieldLengthError: {
      defaultMessage: '{field} must be {v} characters long or less',
      description: 'Value must be max validation',
    },
    positiveNumberError: {
      defaultMessage: 'Value must be a positive number',
      description: 'Value must be a positive number validation',
    },
    maxNumberError: {
      defaultMessage: 'Value must be maximimum {v}',
      description: 'Value must be max validation',
    },
    integerNumberError: {
      defaultMessage: 'Value must be an integer',
      description: 'Value must be an integer validation',
    },
    pseudonymFormatError: {
      defaultMessage: 'Invalid pseudonym format',
      description: 'Pseudonym format error',
    },
    enabled: {
      defaultMessage: 'Enabled',
      description: 'Enabled label',
    },
    nameRequired: {
      defaultMessage: 'Rule Name is required',
      description: 'Rule Name is required',
    },
  },
});
