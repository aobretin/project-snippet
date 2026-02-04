import { createMessages } from 'lib/createMessages';

const prefix = 'governance.riskScoreProfile';
export const messages = createMessages({
  prefix,
  messages: {
    categoryNameMaxLengthError: {
      defaultMessage: 'Category name cannot exceed {length} characters',
      description: 'Category name length error',
    },
    exportLabel: {
      defaultMessage: 'Export',
      description: 'Export label',
    },
    fieldMaxError: {
      defaultMessage: 'Field must be less or equal than {max}',
      description: 'Field min number error',
    },
    fieldMinError: {
      defaultMessage: 'Field must be greater or equal than {min}',
      description: 'Field min number error',
    },
    fieldNumberError: {
      defaultMessage: 'Field must be a number',
      description: 'Field number error',
    },
    fieldPositiveError: {
      defaultMessage: 'Field must be a positive number',
      description: 'Field positive number error',
    },
    fieldRequiredError: {
      defaultMessage: 'This is a required field',
      description: 'Field required error',
    },
    importLabel: {
      defaultMessage: 'Import',
      description: 'Import label',
    },
    networkError: {
      defaultMessage: 'Could not update Risk Score Profile',
      description: 'Risk Score Profile Network Error Message',
    },
    networkErrorDownload: {
      defaultMessage: 'Could not export risk score profile',
      description: 'Export error message',
    },
    resetButton: {
      defaultMessage: 'Reset',
      description: 'Reset button label',
    },
    saveButton: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    successImportedRiskScoreProfileMessage: {
      defaultMessage: 'Successfully imported Risk Score Profile',
      description: 'Risk Score Profile import success message',
    },
    successUpdatedRiskScoreProfileMessage: {
      defaultMessage: 'Successfully updated Risk Score Profile',
      description: 'Risk Score Profile update success message',
    },
    moreThanTwoDecimalsError: {
      defaultMessage: 'Number must have two decimals or less',
      description: 'Field Decimals error',
    },
    title: {
      defaultMessage: 'Risk Score Configuration',
      description: 'Risk Score Configuration title',
    },
    valueAboveError: {
      defaultMessage: 'Value must be above {min}',
      description: 'Field above error',
    },
    valueBelowError: {
      defaultMessage: 'Value must be below {max}',
      description: 'Field below error',
    },
    valueBetweenError: {
      defaultMessage: 'Value must be between {min} and {max}',
      description: 'Field between error',
    },
    riskFactors: {
      defaultMessage: 'Risk Factors',
      description: 'Risk Factors Tab',
    },
    riskCategories: {
      defaultMessage: 'Risk Categories',
      description: 'Risk Categories Tab',
    },
    // risk score factors
    pseudonymizationProtectionRiskFactor: {
      defaultMessage: 'Pseudonymization',
      description: 'Pseudonymization table',
    },
    dataTransformationProtectionRiskFactor: {
      defaultMessage: 'Data Transformation',
      description: 'Data Transformation table',
    },
    clearTextProtectionRiskFactor: {
      defaultMessage: 'Clear Text',
      description: 'Clear Text table',
    },
    fieldTypeInputCategoricalLabel: {
      defaultMessage: '{name} Attribute',
      description: 'Direct Attribute label',
    },
    fieldTypeInputLabel: {
      defaultMessage: '{name} Identifier',
      description: 'Direct Identifier label',
    },
    lowCardinalityLabel: {
      defaultMessage: 'Penalty',
      description: 'Low Cardinality Label',
    },
    fieldTypeTagsCategoricalLabel: {
      defaultMessage: '{name} Attribute Field Type Tags',
      description: 'field type Field Type Tags table',
    },
    fieldTypeTagsLabel: {
      defaultMessage: '{name} Identifier Field Type Tags',
      description: 'field type Field Type Tags table',
    },
    categoryName: {
      defaultMessage: 'Category name',
      description: 'Category name table',
    },
    categoryColor: {
      defaultMessage: 'Color',
      description: 'Color table',
    },
    categoryMinimumValue: {
      defaultMessage: 'Minimum Value',
      description: 'Minimum Value table',
    },
    cumulativeThresholdValue: {
      defaultMessage: 'Cumulative Threshold',
      description: 'Cumulative Threshold Value table',
    },
    riskFactorsTitle: {
      defaultMessage: 'Protection Risk Factor',
      description: 'Protection Risk Factor header',
    },
    coreProtectionFactors: {
      defaultMessage: 'Baseline',
      description: 'Protection Risk Factor header',
    },
    fieldTypeRiskFactorHeader: {
      defaultMessage: 'Field Type Risk Factor',
      description: 'Field Type Risk Factor header',
    },
    lowCardinalityFactors: {
      defaultMessage: 'Low Cardinality Penalty',
      description: 'Low Cardinality Threshold header',
    },
    lowCardinalityFactorsSubTitle: {
      defaultMessage: 'Increases Risk',
      description: 'Increases Risk subtitle',
    },
    pseudonymizedFieldBonusSubTitle: {
      defaultMessage: 'Reduces Risk',
      description: 'Reduces Risk subtitle',
    },
    pseudonymizedFieldBonus: {
      defaultMessage: 'Field Name Pseudonymization',
      description: 'Field Name Pseudonymization Threshold header',
    },
    showInTableLabel: {
      defaultMessage: 'Show in table',
      description: 'Show in table table',
    },
    fieldTypeRiskFactorCategoriesHeader: {
      defaultMessage: 'Categories',
      description: 'Categories header',
    },
    showScenarioInTableHeader: {
      defaultMessage: 'Show Scenario In Table',
      description: 'Show Scenario In Table table header',
    },
    protectionRiskFactorHeader: {
      defaultMessage: 'Protection Risk Factor',
      description: 'Protection Risk Factor table header',
    },
    pseudonymizationHeader: {
      defaultMessage: 'Pseudonymization',
      description: 'Pseudonymization table header',
    },
    dataTransformationHeader: {
      defaultMessage: 'Data Transformation',
      description: 'Data Transformation table header',
    },
    clearTextHeader: {
      defaultMessage: 'Clear Text',
      description: 'Clear Text table header',
    },
    directIdentifierLabel: {
      defaultMessage: 'Direct identifier',
      description: 'Direct identifier table label',
    },
    quasiOffLabel: {
      defaultMessage: 'Quasi - Risk Scoring Off',
      description: 'Quasi - Risk Scoring Off table label',
    },
    quasiOnKLabel: {
      defaultMessage: 'Quasi {quasi}/K, K = {k}',
      description: 'Quasi - Risk Scoring On, K = 5 table label',
    },
    indirectIdentifierLabel: {
      defaultMessage: 'Indirect identifier',
      description: 'Indirect identifier table label',
    },
    categoricalAttributeIdentifierLabel: {
      defaultMessage: 'Categorical Attribute',
      description: 'Categorical Attribute identifier table label',
    },
    showInTableBaselineLabel: {
      defaultMessage: 'Baseline',
      description: 'Baseline label',
    },
    showInTableLowCardinalityLabel: {
      defaultMessage: 'Low Cardinality Penalty',
      description: 'Low Cardinality Threshold label',
    },
    showInTableFieldNamePseudo: {
      defaultMessage: 'Field Name Pseudonymization',
      description: 'Field Name Pseudonymization label',
    },
    hypotheticalThresholdLabel: {
      defaultMessage: 'Scenario K-Anonymity Threshold',
      description: 'Scenario K-Anonymity Threshold label',
    },
    howItsDoneLabel: {
      defaultMessage: 'How is this calculated?',
      description: 'How is this calculated label',
    },
    tooltipBaseValue: {
      defaultMessage: '<span>{v}</span> Baseline',
      description: 'Tooltip base value text',
    },
    tooltipLowCardValue: {
      defaultMessage: '<span>+{v}</span> Low Cardinality Penalty',
      description: 'Tooltip low cardinality value text',
    },
    tooltipPseudoValue: {
      defaultMessage: '<span>-{v}</span> Field Name Pseudonymization',
      description: 'Tooltip pseudo value text',
    },
    tooltipTotalValue: {
      defaultMessage: '<span>={v}</span> Risk Factor',
      description: 'Tooltip total value text',
    },
  },
});
