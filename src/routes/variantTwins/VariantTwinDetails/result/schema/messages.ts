import { createMessages } from 'lib/createMessages';

const prefix = 'variantTwin.details.result.schema';
export const messages = createMessages({
  prefix,
  messages: {
    dataTypeLabel: {
      defaultMessage: 'Data Type',
      description: 'Data type column header',
    },
    fieldLabel: {
      defaultMessage: 'Field',
      description: 'Field column header',
    },
    noDataToShow: {
      defaultMessage: 'No data to show',
      description: 'No data to show message',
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
  },
});
