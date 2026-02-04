import { createMessages } from 'lib/createMessages';

const prefix = 'governance.tagAssignmentRulesTab.filters';

export const messages = createMessages({
  prefix,
  messages: {
    filterButtonText: {
      defaultMessage: 'Filters',
      description: 'Filters btn text',
    },

    fieldTagsLabel: {
      defaultMessage: 'Field Type Tags',
      description: 'Filter "field type tag" label',
    },

    fieldNamesLabel: {
      defaultMessage: 'Field Names',
      description: 'Filter "field name" label',
    },

    enabledLabel: {
      defaultMessage: 'Enabled',
      description: 'Filter "enabled" label',
    },

    selectPlaceholder: {
      defaultMessage: 'Select',
      description: 'select label',
    },

    yesOption: {
      defaultMessage: 'Yes',
      description: 'yes label',
    },

    noOption: {
      defaultMessage: 'No',
      description: 'no label',
    },

    allOption: {
      defaultMessage: 'All',
      description: 'all label',
    },
  },
});
