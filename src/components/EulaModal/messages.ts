import { createMessages } from 'lib/createMessages';

const prefix = 'components.eulaModal';
export const messages = createMessages({
  prefix,
  messages: {
    packagesHeaderTitle: {
      defaultMessage: 'Package',
      description: 'The text displayed packages table header',
    },

    licenseHeaderTitle: {
      defaultMessage: 'License(s)',
      description: 'The text displayed license table header',
    },

    linkHeaderTitle: {
      defaultMessage: 'Link',
      description: 'The text displayed link table header',
    },

    backToEulaText: {
      defaultMessage: 'Back to EULA',
      description: 'The text displayed in the "Back to EULA" button for the OSS modal',
    },

    acceptEULAText: {
      defaultMessage: 'I agree',
      description: 'The text displayed in the "agree" button for the EULA modal',
    },

    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'The text displayed in the "cancel" button for the EULA modal',
    },

    closeButtonText: {
      defaultMessage: 'Close',
      description: 'The text displayed in the "close" button for the EULA modal',
    },

    eulaSubtitle: {
      defaultMessage: 'Accept the terms to continue',
      description: 'The subtitle for the end user license agreement modal',
    },

    eulaTitle: {
      defaultMessage: 'End User License Agreement',
      description: 'The title for the end user license agreement modal',
    },

    licensesDisclaimer: {
      defaultMessage:
        'These licenses are for the open source components used by Data Embassy software, which may use subcomponent licenses which will be displayed as part of the component license. Licensees of Data Embassy are bound by all component and subcomponent licenses.',
      description: 'Disclaimer for licenses',
    },
    noLicenseMessage: {
      defaultMessage: 'No license information is available',
      description: 'The text displayed when license information is not available for a dependency',
    },

    unknownVersion: {
      defaultMessage: 'Dependency license is not known',
      description:
        'The text displayed when license version information is not available for a dependency',
    },
  },
});
