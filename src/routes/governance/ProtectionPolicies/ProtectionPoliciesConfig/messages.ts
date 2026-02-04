import { createMessages } from 'lib/createMessages';

const prefix = 'governance.protectionPolicies.protectionPoliciesConfig';
export const messages = createMessages({
  prefix,
  messages: {
    regoPoliciesTitle: {
      defaultMessage: 'Rego policies',
      description: 'Rego policies title',
    },
    regoRadioLabel: {
      defaultMessage: 'Rules (Rego)',
      description: 'Rego radio label',
    },
    jsonRadioLabel: {
      defaultMessage: 'Data (JSON)',
      description: 'JSON radio label',
    },
    fileTypeLabel: {
      defaultMessage: 'File type',
      description: 'File type label',
    },
    fileNameLabel: {
      defaultMessage: 'File name',
      description: 'File name label',
    },
    jsonBuilderLabel: {
      defaultMessage: 'Professional Mode',
      description: 'Professional Mode label',
    },
  },
});
