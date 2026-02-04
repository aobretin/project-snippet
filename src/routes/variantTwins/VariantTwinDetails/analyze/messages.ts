import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.analyze';
export const messages = createMessages({
  prefix,
  messages: {
    title: {
      defaultMessage: 'Analyze Input',
      description: 'Header title',
    },
    subtitle: {
      defaultMessage:
        'We have analyzed the uploaded dataset. You can see the result of this work in the table.',
      description: 'Header subtitle',
    },
    relationships: {
      defaultMessage: 'Relationships',
      description: 'Relationships button',
    },
    businessRules: {
      defaultMessage: 'Business rules',
      description: 'Business rules button',
    },
    schema: {
      defaultMessage: 'Schema',
      description: 'Schema button',
    },
    preview: {
      defaultMessage: 'Preview input',
      description: 'Preview input button',
    },
    previewDescription: {
      defaultMessage: 'Preview header description',
      description: 'Previewing up to 50 rows',
    },
    analysisInProgress: {
      defaultMessage: 'Analysis in progress...',
      description: 'Analysis in progress label',
    },
    noDataToShow: {
      defaultMessage: 'No data to show',
      description: 'No data to show message',
    },
    columnName: {
      defaultMessage: 'Column name',
      description: 'Column name header',
    },
    dataType: {
      defaultMessage: 'Data type',
      description: 'Data type header',
    },
    count: {
      defaultMessage: 'Count',
      description: 'Count header',
    },
    fieldTags: {
      defaultMessage: 'Field tags',
      description: 'Field tags header',
    },
    type_string: {
      defaultMessage: 'String',
      description: 'Label for string type',
    },
    type_int: {
      defaultMessage: 'Integer',
      description: 'Label for integer type',
    },
    type_long: {
      defaultMessage: 'Long',
      description: 'Label for long integer type',
    },
    type_float: {
      defaultMessage: 'Float',
      description: 'Label for floating point number type',
    },
    type_double: {
      defaultMessage: 'Double',
      description: 'Label for double precision floating point number type',
    },
    type_boolean: {
      defaultMessage: 'Boolean',
      description: 'Label for boolean type',
    },
    type_null: {
      defaultMessage: 'Null',
      description: 'Label for null type',
    },
    type_bytes: {
      defaultMessage: 'Bytes',
      description: 'Label for bytes type',
    },
    assignTagsButtonText: {
      defaultMessage: 'Auto assign',
      description: 'Auto assign button text',
    },
    editFieldTagsModalTitle: {
      defaultMessage: 'Edit field tags',
      description: 'Edit field tags modal title',
    },
    saveBtnText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    cancelBtnText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    tagsLabel: {
      defaultMessage: 'Field Tags',
      description: 'Tags label',
    },
    updateFieldTagsSuccess: {
      defaultMessage: 'Field tags updated successfully',
      description: 'Field tags updated success message',
    },
    updateFieldTagsError: {
      defaultMessage: 'Could not update field tags',
      description: 'Field tags update error message',
    },
    assignFieldsTagsTooltipText: {
      defaultMessage: 'This action will auto assign matching tags and update the schema',
      description: 'Assign fields tags tooltip text',
    },
  },
});
