import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwins.pseudonymized.editFieldConfiguration';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Edit Field',
      description: 'edit field title',
    },
    input: {
      defaultMessage: 'Input',
      description: 'Input section title',
    },
    linkFieldTitle: {
      defaultMessage: 'Link Field',
      description: 'Link Field section title',
    },
    inputField: {
      defaultMessage: 'Input Field',
      description: 'Input field label',
    },
    inputDataType: {
      defaultMessage: 'Input data type',
      description: 'Input data type field label',
    },
    fieldTypeTags: {
      defaultMessage: 'Field types tags',
      description: 'Field type tags label',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    pseudonymize: {
      defaultMessage: 'Pseudonymize',
      description: 'Pseudonymize label',
    },
    jurisdictions: {
      defaultMessage: 'Jurisdictions',
      description: 'Jurisdictions label',
    },
    useCases: {
      defaultMessage: 'Use cases',
      description: 'Use cases label',
    },
    recipients: {
      defaultMessage: 'Recipients',
      description: 'Recipients label',
    },
    linkField: {
      defaultMessage: 'Link field',
      description: 'Link field label',
    },
    inputFieldSourceDropdownLabel: {
      defaultMessage: 'Input field source',
      description: 'Input field source dropdown label',
    },
    protectionRule: {
      defaultMessage: 'Protection rule',
      description: 'Title and protectino rule field label',
    },
    transformation: {
      defaultMessage: 'Transformation',
      description: 'Transformation field label',
    },
    configuration: {
      defaultMessage: 'Configuration',
      description: 'Configuration subheader',
    },
    changeSettings: {
      defaultMessage: 'Change Settings',
      description: 'Change settings button label',
    },
    cancelChanges: {
      defaultMessage: 'Cancel Changes',
      description: 'Cancel changes button label',
    },
    transformationSettings: {
      defaultMessage: 'Transformation settings',
      description: 'Transformation settings subheading',
    },
    advancedSettings: {
      defaultMessage: 'Advanced Settings',
      description: 'Advanced settings subheading',
    },
    includeInKScore: {
      defaultMessage: 'Include in K-Score',
      description: 'Include in K-Score label',
    },
    pseudonymType: {
      defaultMessage: 'Pseudonym type',
      description: 'Pseudonym type label',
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
    relinkable: {
      defaultMessage: 'Relinkable Only',
      description: 'Relinkable label',
    },
    reversible: {
      defaultMessage: 'Relinkable and Reversible',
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
      defaultMessage: 'Prefix*',
      description: 'Prefix label',
    },
    blockSize: {
      defaultMessage: 'Block size (bytes)*',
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
    key: {
      defaultMessage: 'Key',
      description: 'Label for the key input',
    },
    keyInfo: {
      defaultMessage:
        'This value is used as the cryptographic key in the algorithm that creates the associative pseudonym.',
      description: 'Information for the key input',
    },
    updateFieldSuccess: {
      defaultMessage: 'Updated Variant Twin output!',
      description: 'Message shown when the user has updated the variant twin field',
    },
    networkErrorPreviewOutput: {
      defaultMessage: 'The system has encountered an unknown error.',
      description: 'Network Error Message',
    },
    false: {
      defaultMessage: 'false',
      description: 'false radio label',
    },
    true: {
      defaultMessage: 'true',
      description: 'true radio label',
    },
    outputTitle: {
      defaultMessage: 'Output',
      description: 'Output section title',
    },
    outputFieldLabel: {
      defaultMessage: 'Output field',
      description: 'Output field label',
    },
    pseudonymisedTitle: {
      defaultMessage: 'Pseudonymize output field name',
      description: 'Pseudonymised title',
    },
    outputDataTypeTitle: {
      defaultMessage: 'Output data type',
      description: 'Output data type title',
    },
    riskScoreTitle: {
      defaultMessage: 'Risk score level',
      description: 'Risk Score title',
    },
    testPreviewTitle: {
      defaultMessage: 'Test preview',
      description: 'Test preview title',
    },
    inputTestPreviewLabel: {
      defaultMessage: 'Input',
      description: 'Input test preview label',
    },
    linkableProjectLabel: {
      defaultMessage: 'Select project',
      description: 'Linkable project label',
    },
    linkableVariantTwinLabel: {
      defaultMessage: 'Select variant twin',
      description: 'Linkable variant twin label',
    },
    linkableFieldTwinLabel: {
      defaultMessage: 'Select field',
      description: 'Linkable field label',
    },
    linkFieldCheckWarning: {
      defaultMessage:
        'Warning: By performing this action, you will lose the current configuration. Are you sure you want to continue?',
      description: 'Link Field checkbox warning',
    },
    cancelPopupBtnText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    continuePopupBtnText: {
      defaultMessage: 'Continue',
      description: 'Continue button text',
    },
  },
});
