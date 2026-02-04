import { createMessages } from 'lib/createMessages';

const prefix = 'administration';
export const messages = createMessages({
  prefix,
  messages: {
    administration: {
      defaultMessage: 'Administration',
      description: 'Administration page header / breadcrumb',
    },
    importConfiguration: {
      defaultMessage: 'Import Configurations',
      description: 'Label for the button used to import configurations',
    },
    connectionProfiles: {
      defaultMessage: 'Connection Profiles',
      description: 'Connection profiles tab',
    },
    tagManagement: {
      defaultMessage: 'Tag Management',
      description: 'Tag Management tab',
    },
    rolesAndPermissions: {
      defaultMessage: 'Roles and Permissions',
      description: 'Roles and Permissions tab',
    },
    tagAssignmentRulesTab: {
      defaultMessage: 'Tag Assignment Rules',
      description: 'Tag Assignment Rules tabs',
    },
    riskScoreRulesTab: {
      defaultMessage: 'Risk Score Rules',
      description: 'Risk Score Rules tab',
    },
    userManagement: {
      defaultMessage: 'User Management',
      description: 'User Management tab',
    },
  },
});
