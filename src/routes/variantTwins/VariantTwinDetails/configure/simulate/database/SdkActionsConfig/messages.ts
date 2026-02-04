import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.configure.simulate.database.sdkActionsConfig';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Select column type',
      description: 'Select column type title',
    },
    description: {
      defaultMessage: 'Table: {tableName} | Column: {columnName}',
      description: 'Select column type title',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button',
    },
    searchLabel: {
      defaultMessage: 'Search',
      description: 'Search label',
    },
    select: {
      defaultMessage: 'Select',
      description: 'Select button',
    },
    creditCardType: {
      defaultMessage: 'Credit Card Type',
      description: 'Credit Card Type label',
    },
    startDate: {
      defaultMessage: 'Start Date',
      description: 'Start Date label',
    },
    endDate: {
      defaultMessage: 'End Date',
      description: 'End Date label',
    },
    minimumAge: {
      defaultMessage: 'Minimum Age',
      description: 'Minimum Age label',
    },
    maximumAge: {
      defaultMessage: 'Maximum Age',
      description: 'Maximum Age label',
    },
    approximateNumChars: {
      defaultMessage: 'Approximate Num Chars',
      description: 'Approximate Num Chars label',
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
    chooseStartDatePlaceholder: {
      defaultMessage: 'Choose start date',
      description: 'Action "start date" placeholder',
    },
    chooseEndDatePlaceholder: {
      defaultMessage: 'Choose end date',
      description: 'Action "end date" placeholder',
    },
    parametersTitle: {
      defaultMessage: 'Parameters',
      description: 'Parameters title',
    },
    noConfigRequiredText: {
      defaultMessage: 'No config required',
      description: 'No config required text',
    },
    Address: {
      defaultMessage: 'Simulate an address.',
      description: 'Address description',
    },
    BBAN: {
      defaultMessage: 'Simulate a Basic Bank Account Number.',
      description: 'BBAN description',
    },
    URL: {
      defaultMessage: 'Simulate a Uniform Resource Locator (URL).',
      description: 'URL description',
    },
    Word: {
      defaultMessage: 'Simulate a word.',
      description: 'Word description',
    },
    CreditCardNumber: {
      defaultMessage: 'Simulate a credit card number.',
      description: 'Credit Card Number description',
    },
    creditCardTypeHint: {
      defaultMessage: 'Choose credit card type',
      description: 'Choose credit card type tooltip',
    },
    City: {
      defaultMessage: 'Simulate a city name.',
      description: 'City description',
    },
    Job: {
      defaultMessage: 'Simulate a job position.',
      description: 'Job description',
    },
    Date: {
      defaultMessage: 'Simulate a date.',
      description: 'Date description',
    },
    patternHint: {
      defaultMessage: 'Date format. Default is ISO 8601: year-month-day.',
      description: 'Choose pattern tooltip',
    },
    Country: {
      defaultMessage: 'Simulate a country name.',
      description: 'Country description',
    },
    FirstName: {
      defaultMessage: 'Simulate a person’s first name.',
      description: 'First Name description',
    },
    DateBetween: {
      defaultMessage: 'Simulate a date within a range.',
      description: 'Date Between description',
    },
    startDateHint: {
      defaultMessage:
        'Date range start. The default is "-30y", i.e. 30 years ago. The start date must happen before the end_date',
      description: 'Choose start date tooltip',
    },
    endDatehint: {
      defaultMessage: 'Date range end. The end date must happen after start_date',
      description: 'Choose end date tooltip',
    },
    CountryCode: {
      defaultMessage: 'Simulate a country code.',
      description: 'Country Code description',
    },
    LastName: {
      defaultMessage: 'Simulate a person’s last name.',
      description: 'Last Name description',
    },
    Postcode: {
      defaultMessage: 'Simulate a postcode.',
      description: 'Postcode description',
    },
    LicensePlate: {
      defaultMessage: 'Simulate a vehicle’s license plate.',
      description: 'License Plate description',
    },
    IBAN: {
      defaultMessage: 'Simulate an International Bank Account Number.',
      description: 'IBAN description',
    },
    SWIFT: {
      defaultMessage: 'Simulate a SWIFT/BIC code.',
      description: 'SWIFT description',
    },
    Company: {
      defaultMessage: 'Simulate a company name.',
      description: 'Company description',
    },
    Email: {
      defaultMessage: 'Simulate an email address.',
      description: 'Email description',
    },
    Name: {
      defaultMessage: 'Simulate a person’s full name.',
      description: 'Name description',
    },
    Prefix: {
      defaultMessage: 'Simulate a person’s name prefix, e.g. Dr.',
      description: 'Prefix description',
    },
    Suffix: {
      defaultMessage: 'Simulate a person’s name suffix, e.g. PhD.',
      description: 'Suffix description',
    },
    PhoneNumber: {
      defaultMessage: 'Simulate a phone number.',
      description: 'Phone Number description',
    },
    SSN: {
      defaultMessage: 'Simulate a Social Security Number.',
      description: 'SSN description',
    },
    RandomBool: {
      defaultMessage: 'Random boolean simulator column.',
      description: 'Random Bool description',
    },
    DateOfBirth: {
      defaultMessage: 'Simulate a person’s date of birth.',
      description: 'Date Of Birth description',
    },
    minimumAgeHint: {
      defaultMessage: 'Simulated date will be lower bounded to this minimum age in years.',
      description: 'Minimum age tooltip',
    },
    maximumAgeHint: {
      defaultMessage: 'Simulated date will be upper bounded to this maximum age in years.',
      description: 'Maximum age tooltip',
    },
    Gaussian: {
      defaultMessage: 'Gaussian distribution simulator column.',
      description: 'Gaussian description',
    },
    muHint: {
      defaultMessage: 'Mean of the Gaussian.',
      description: 'Mean tooltip',
    },
    stdHint: {
      defaultMessage: 'Standard deviation of the Gaussian.',
      description: 'Standard deviation tooltip',
    },
    RandomInt: {
      defaultMessage: 'Random integer simulator column.',
      description: 'Random Int description',
    },
    minHint: {
      defaultMessage: 'Minimum integer to sample.',
      description: 'Minimum value tooltip',
    },
    maxHint: {
      defaultMessage: 'Maximum integer to sample.',
      description: 'Maximum value tooltip',
    },
    uniqueHint: {
      defaultMessage:
        'Whether the returned integer list must consist of unique values. If unique is True, the maximum number of integers to draw is limited by the range defined by the min and max values',
      description: 'Unique tooltip',
    },
    Uniform: {
      defaultMessage: 'Uniform distribution simulator column.',
      description: 'Uniform description',
    },
    aHint: {
      defaultMessage: 'Minimum value of the uniform distribution.',
      description: 'Lower bound tooltip',
    },
    bHint: {
      defaultMessage: 'Maximum value of the uniform distribution.',
      description: 'Upper bound tooltip',
    },
    BetaVariate: {
      defaultMessage: 'Beta distribution simulator column.',
      description: 'Beta Variate description',
    },
    alphaHint: {
      defaultMessage: 'Parameter alpha of the beta distribution. Strictly positive.',
      description: 'Alpha tooltip',
    },
    betaHint: {
      defaultMessage: 'Parameter beta of the beta distribution. Strictly positive.',
      description: 'Beta tooltip',
    },
    ExpoVariate: {
      defaultMessage: 'Exponential distribution simulator column.',
      description: 'Expo Variate description',
    },
    lambdHint: {
      defaultMessage:
        'Parameter lambda of the exponential distribution. It is 1 over the desired mean. It must be different from 0.',
      description: 'Lambda tooltip',
    },
    SequentialIdentifier: {
      defaultMessage: 'Sequential integers simulator column.',
      description: 'Sequential Identifier description',
    },
    startHint: {
      defaultMessage: 'Minimum integer to sample.',
      description: 'Start value tooltip',
    },
    Text: {
      defaultMessage: 'Simulate arbitrary lines of text in a given locale.',
      description: 'Text description',
    },
    approximateNumCharsHint: {
      defaultMessage: 'Approximate number of characters the text string will have.',
      description: 'Approximate number of characters tooltip',
    },
  },
});
