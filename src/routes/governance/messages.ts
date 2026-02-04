import { createMessages } from 'lib/createMessages';

const prefix = 'governance';
export const messages = createMessages({
  prefix,
  messages: {
    governance: {
      defaultMessage: 'Governance',
      description: 'Governance breadcrumb/heading',
    },
    governanceStructuredTitle: {
      defaultMessage: ' > Structured/Tabular data',
      description: 'Governance Structured page header / breadcrumb',
    },
    governanceUnstructuredTitle: {
      defaultMessage: ' > Unstructured text',
      description: 'Governance Unstructured page header / breadcrumb',
    },
    importConfiguration: {
      defaultMessage: 'Import Configurations',
      description: 'Label for the button used to import configurations',
    },
    protectionRulesTab: {
      defaultMessage: 'Protection Rules',
      description: 'Protection Rules tab',
    },
    kAnonymityRulesTab: {
      defaultMessage: 'K-Anonymity Rules',
      description: 'K-Anonymity Rules tab',
    },
    tagAssignmentRulesTab: {
      defaultMessage: 'Tag Assignment Rules',
      description: 'Tag Assignment Rules tabs',
    },
    riskScoreRulesTab: {
      defaultMessage: 'Risk Score Rules',
      description: 'Risk Score Rules tab',
    },
    detectionProfilesTab: {
      defaultMessage: 'Detection Profiles',
      description: 'Detection Profiles tab',
    },
    protectionPoliciesTab: {
      defaultMessage: 'Protection Policies',
      description: 'Protection Policies tab',
    },
    classificationProfilesTab: {
      defaultMessage: 'Classification Profiles',
      description: 'Classification Profiles tab',
    },
  },
});
