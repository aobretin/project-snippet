import { createMessages } from 'lib/createMessages';

const prefix = 'projects.projectListLayouts';
export const messages = createMessages({
  prefix,
  messages: {
    nameHeader: {
      defaultMessage: 'Name',
      description: 'Name header',
    },
    descriptionHeader: {
      defaultMessage: 'Description',
      description: 'Description header',
    },
    groupsHeader: {
      defaultMessage: 'Group(s)',
      description: 'Groups header',
    },
    noDescriptionText: {
      defaultMessage: 'No description',
      description: 'No description text',
    },
    variantTwinsCreateLabel: {
      defaultMessage: 'Variant Twins Created',
      description: 'Variant Twins Created label',
    },
    recordsProcessedLabel: {
      defaultMessage: 'Records Processed',
      description: 'Records Processed label',
    },
    groupsLabel: {
      defaultMessage: 'Group(s)',
      description: 'Group(s) label',
    },
    createdLabel: {
      defaultMessage: 'Created',
      description: 'Created label',
    },
    ownerLabel: {
      defaultMessage: 'Owner',
      description: 'Owner label',
    },
    tagsLabel: {
      defaultMessage: 'Tag(s)',
      description: 'Tag(s) label',
    },
    dataControllerLabel: {
      defaultMessage: 'Data Controller',
      description: 'Data Controller label',
    },
    recipientsLabel: {
      defaultMessage: 'Recipient(s)',
      description: 'Recipient(s) label',
    },
    jurisdictionsLabel: {
      defaultMessage: 'Jurisdiction(s)',
      description: 'Jurisdiction(s) label',
    },
    useCasesLabel: {
      defaultMessage: 'Use case(s)',
      description: 'Use case(s) label',
    },
  },
});
