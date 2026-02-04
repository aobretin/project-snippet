import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.configure.simulate.database';
export const messages = createMessages({
  prefix,
  messages: {
    tableTitle: {
      defaultMessage: 'Tables',
      description: 'Tables title',
    },
    addTableButton: {
      defaultMessage: 'Add Table',
      description: 'Add Table button',
    },
    tableNameLabel: {
      defaultMessage: 'Table Name',
      description: 'Table Name label',
    },
    numberOfRecordsLabel: {
      defaultMessage: 'Number of Records',
      description: 'Number of Records label',
    },
    columnNameHeader: {
      defaultMessage: 'Column Name',
      description: 'Column Name header',
    },
    columnTypeHeader: {
      defaultMessage: 'Column Type',
      description: 'Column Type header',
    },
    optionsHeader: {
      defaultMessage: 'Options',
      description: 'Options header',
    },
    addColumnButton: {
      defaultMessage: 'Add Column',
      description: 'Add Column button',
    },
    columnTypeEmptyPlaceholder: {
      defaultMessage: 'Select type',
      description: 'Column Type empty placeholder',
    },
    CountryCode: {
      defaultMessage: 'Country Code',
      description: 'Country Code label',
    },
    LicensePlate: {
      defaultMessage: 'License Plate',
      description: 'License Plate label',
    },
    FirstName: {
      defaultMessage: 'First Name',
      description: 'First Name label',
    },
    LastName: {
      defaultMessage: 'Last Name',
      description: 'Last Name label',
    },
    PhoneNumber: {
      defaultMessage: 'Phone Number',
      description: 'Phone Number label',
    },
    RandomBool: {
      defaultMessage: 'Random Bool',
      description: 'Random Bool label',
    },
    CreditCardNumber: {
      defaultMessage: 'Credit Card Number',
      description: 'Credit Card Number label',
    },
    DateBetween: {
      defaultMessage: 'Date Between',
      description: 'Date Between label',
    },
    DateOfBirth: {
      defaultMessage: 'Date Of Birth',
      description: 'Date Of Birth label',
    },
    RandomInt: {
      defaultMessage: 'Random Int',
      description: 'Random Int label',
    },
    BetaVariate: {
      defaultMessage: 'Beta Variate',
      description: 'Beta Variatelabel',
    },
    ExpoVariate: {
      defaultMessage: 'Expo Variate',
      description: 'Expo Variate label',
    },
    SequentialIdentifier: {
      defaultMessage: 'Sequential Identifier',
      description: 'Sequential Identifier label',
    },
    recordsNoIntegerError: {
      defaultMessage: 'Records must be an integer',
      description: 'Records integer error',
    },
    recordsNoPositiveError: {
      defaultMessage: 'Records must be a positive number',
      description: 'Records positive error',
    },
    recordsNoRequredError: {
      defaultMessage: 'Records Number is required',
      description: 'Records required error',
    },
    configFieldRequredError: {
      defaultMessage: 'Config Field is required',
      description: 'Config field required error',
    },
    biggerThanError: {
      defaultMessage: 'Config Field must be more than "{v}"',
      description: 'Config field bigger error',
    },
    smallerThanError: {
      defaultMessage: 'Config Field must be less than "{v}"',
      description: 'Config field bigger error',
    },
    configFieldError: {
      defaultMessage: 'Config Field must be a positive number',
      description: 'Config Field positive error',
    },
    configDoubleError: {
      defaultMessage: 'Config Field must be a double',
      description: 'Config Field double error',
    },
    configIntError: {
      defaultMessage: 'Config Field must be an integer',
      description: 'Config Field integer error',
    },
    networkError: {
      defaultMessage: 'Could not start Simulate Data',
      description: 'Simulate Data Network Error Message',
    },
    generateSuccessMessage: {
      defaultMessage: 'Successfully started Simulate Data',
      description: 'Simulate Data creation success message',
    },
    duplicateTableError: {
      defaultMessage: 'A table with the name "{tableName}" already exists.',
      description: 'Duplicate table name error',
    },
    duplicateFieldError: {
      defaultMessage: 'A field with the name "{fieldName}" already exists.',
      description: 'Duplicate field name error',
    },
    nameRequired: {
      defaultMessage: 'Name is required',
      description: 'Simulation Configuration Step name validation ',
    },
    longTableNameError: {
      defaultMessage: 'Table name should be at most 500 characters',
      description: 'Invalid long field name',
    },
    longFieldNameError: {
      defaultMessage: 'Field name should be at most 500 characters',
      description: 'Invalid long field name',
    },
    typeRequired: {
      defaultMessage: 'Type is required',
      description: 'Simulation Configuration Step type validation',
    },
    saveBtnText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    deleteModalTitleColumn: {
      defaultMessage: 'Delete Column',
      description: 'Delete modal title',
    },
    deleteModalTextColumn: {
      defaultMessage:
        'You will also permanently lose all data related to this Column. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteModalTitleTable: {
      defaultMessage: 'Delete Table',
      description: 'Delete modal title',
    },
    deleteModalTextTable: {
      defaultMessage:
        'You will also permanently lose all data related to this Table and all its configured Columns. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    deleteColumnsButton: {
      defaultMessage: 'Delete Columns',
      description: 'Delete Columns button',
    },
    updateConfigSuccessMessage: {
      defaultMessage: 'Configuration updated successfully',
      description: 'Update config success message',
    },
    updateConfigErrorMessage: {
      defaultMessage: 'Error updating configuration',
      description: 'Update config error message',
    },
  },
});
