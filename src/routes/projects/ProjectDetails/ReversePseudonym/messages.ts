import { createMessages } from 'lib/createMessages';

const prefix = 'projects.projectDetails.reversePseudonum';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Input Pseudonyms',
      description: 'Reverse Pseudonym title',
    },
    stepTwoTitle: {
      defaultMessage: 'Reverse Pseudonym',
      description: 'Reverse Pseudonym step two title',
    },
    backBtnText: {
      defaultMessage: 'Back',
      description: 'Back button text',
    },
    addidsRequiredError: {
      defaultMessage: 'At least one ADDID is required',
      description: 'Invalid ADDIDS error message',
    },
    addidsInvalidLengthError: {
      defaultMessage: "Limit of {limit} addid's has been exceeded",
      description: 'Invalid ADDIDS length error message',
    },
    pseudonymTypeLabel: {
      defaultMessage: 'Pseudonym Type',
      description: 'Pseudonym Type label',
    },
    outputValuesLabel: {
      defaultMessage: 'Output Values',
      description: 'Output Values label',
    },
    fieldNamesLabel: {
      defaultMessage: 'Field Names',
      description: 'Field Names label',
    },
    additionalHintFile: {
      defaultMessage: 'Files should have flat content (one ADDIDS per line)',
      description: 'Supported file types hint',
    },
    additionalHintText: {
      defaultMessage: 'ADDIDS should be one per line',
      description: 'Supported text types hint',
    },
    nextButtonText: {
      defaultMessage: 'Next',
      description: 'Next button text',
    },
    invalidAddidsError: {
      defaultMessage: 'Could not process provided {type}',
      description: 'Error when addids are not valid',
    },
    noResultsFoundError: {
      defaultMessage: 'No results found for provided {type} - {addids}',
      description: 'Error when no results are found',
    },
    originalVariantTwinLabel: {
      defaultMessage: 'Original Variant Twin',
      description: 'Original Variant Twin label',
    },
    originalProjectLabel: {
      defaultMessage: 'Original Project',
      description: 'Original Project label',
    },
    pseudonymHeader: {
      defaultMessage: 'Pseudonym',
      description: 'Pseudonym table header',
    },
    inputFieldNameHeader: {
      defaultMessage: 'Input Field Name',
      description: 'Input Field Name header',
    },
    fieldHeader: {
      defaultMessage: 'Field',
      description: 'Field table header',
    },
    typeHeader: {
      defaultMessage: 'Type',
      description: 'Type table header',
    },
    originalValueHeader: {
      defaultMessage: 'Original Value',
      description: 'Original Value table header',
    },
  },
});
