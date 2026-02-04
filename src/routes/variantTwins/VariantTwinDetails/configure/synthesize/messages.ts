import { SynthesisAction, SynthesisProfile } from 'api-gen/api';
import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.configure.synthesize';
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
    field: {
      defaultMessage: 'Field',
      description: 'Field column header',
    },
    dataType: {
      defaultMessage: 'Data Type',
      description: 'Data Type column header',
    },
    actions: {
      defaultMessage: 'Actions',
      description: 'Actions column header',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    updateConfigSuccessMessage: {
      defaultMessage: 'Configuration updated successfully',
      description: 'Update config success message',
    },
    updateConfigErrorMessage: {
      defaultMessage: 'Error updating configuration',
      description: 'Update config error message',
    },
    noDataToShow: {
      defaultMessage: 'No data to show',
      description: 'No data to show message',
    },
    numberOfRecords: {
      defaultMessage: 'Number of Records',
      description: 'Number of Records label',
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
    [SynthesisAction.Synthesize]: {
      defaultMessage: 'Synthesize',
      description: 'Synthesize option text',
    },
    [SynthesisAction.Drop]: {
      defaultMessage: 'Drop',
      description: 'Drop option text',
    },
    [SynthesisAction.CopyAsIs]: {
      defaultMessage: 'Copy As Is',
      description: 'Copy As Is option text',
    },
    [SynthesisProfile.Accurate]: {
      defaultMessage: 'Accuracy optimized',
      description: 'Accuracy optimized option text',
    },
    [SynthesisProfile.Fast]: {
      defaultMessage: 'Speed optimized',
      description: 'Speed optimized option text',
    },
  },
});
