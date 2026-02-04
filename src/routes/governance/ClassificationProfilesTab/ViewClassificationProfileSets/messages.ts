import { createMessages } from 'lib/createMessages';

const prefix = 'governance.classificationProfilesTab.viewClassificationProfileSets';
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
    noDescriptionText: {
      defaultMessage: 'No description',
      description: 'No description text',
    },
    profilesLabel: {
      defaultMessage: 'Profiles',
      description: 'Profiles label',
    },
    createdLabel: {
      defaultMessage: 'Created',
      description: 'Created label',
    },
  },
});
