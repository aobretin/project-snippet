import { createMessages } from 'lib/createMessages';
import { DataEmbassyPermissions } from 'lib/useAuth';

const prefix = 'administration.rolesAndPermissions.addEditRolesAndPermissions';
export const messages = createMessages({
  prefix,
  messages: {
    addRoleTitle: {
      defaultMessage: 'Add Role',
      description: 'Add Role',
    },
    editRoleTitle: {
      defaultMessage: 'Edit Role',
      description: 'Edit TRole',
    },
    saveButtonText: {
      defaultMessage: 'Save',
      description: 'Save button text',
    },
    deleteButtonText: {
      defaultMessage: 'Delete',
      description: 'Delete button text',
    },
    cancelButtonText: {
      defaultMessage: 'Cancel',
      description: 'Cancel button text',
    },
    nameRequired: {
      defaultMessage: 'Rule Name is required',
      description: 'Rule Name is required',
    },
    fieldNameRequired: {
      defaultMessage: 'Rule name is required',
      description: 'Rule name required',
    },
    roleNameLabel: {
      defaultMessage: 'Role Name',
      description: 'Role Name',
    },
    descriptionLabel: {
      defaultMessage: 'Description',
      description: 'Description',
    },
    createSuccessMessage: {
      defaultMessage: 'Role created successfully',
      description: 'Role created successfully',
    },
    editSuccessMessage: {
      defaultMessage: 'Role updated successfully',
      description: 'Role updated successfully',
    },
    networkError: {
      defaultMessage: 'Could not create Role',
      description: 'Role Network Error Message',
    },
    networkErrorEdit: {
      defaultMessage: 'Could not update Role',
      description: 'Role Network Error Message',
    },
    corePermissions: {
      defaultMessage: 'Core Permissions',
      description: 'Label for core permissions',
    },
    governancePermissions: {
      defaultMessage: 'Governance Permissions',
      description: 'Label for governance permissions',
    },
    administrationPermissions: {
      defaultMessage: 'Administration Permissions',
      description: 'Label for administration permissions',
    },
    administratorCheckBox: {
      defaultMessage: 'This is a system administrator.',
      description: 'Label for full access',
    },
    removeAdmin: {
      defaultMessage: 'Remove administrator permission?',
      description:
        'A message shown in the header of a confirmation dialog when administrator permission is removed',
    },
    removePermission: {
      defaultMessage: 'Remove permission and save',
      description:
        'A message that is shown on the button that a user clicks to confirm removal of administrator permission',
    },
    removePermissionWarning: {
      defaultMessage:
        'Do you really want to remove administrator permissions from this role? Please be cautious, if you remove administrator permissions from all roles, you may lose all administrative access to the system.',
      description:
        'A message that is shown on the button that a user clicks to confirm removal of administrator permission',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete Role',
      description: 'Delete modal title',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this Role. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    roleDeleteSuccess: {
      defaultMessage: 'Role successfully deleted',
      description: 'Role delete success message',
    },
    roleDeleteError: {
      defaultMessage: 'Role could not be deleted',
      description: 'Role delete notification error text',
    },
    deleteRoleDisabled: {
      defaultMessage:
        'You cannot delete a role that has administration privileges. Please remove administration privileges to delete this role. Be aware that if you remove all roles with administration privileges you may lose access to the system.',
      description: 'A tooltip that appears when the delete role button is disabled',
    },
    [DataEmbassyPermissions.CanManagePseudonymKeys]: {
      defaultMessage: 'Pseudonymization Keys',
      description: 'Pseudonymization Keys label',
    },
    [DataEmbassyPermissions.CanGenerateSyntheticData]: {
      defaultMessage: 'Synthetic Data',
      description: 'Synthetic Data label',
    },
    [DataEmbassyPermissions.CanManageConnectionProfiles]: {
      defaultMessage: 'Connection Profiles',
      description: 'Connection Profiles label',
    },
    [DataEmbassyPermissions.CanWriteDataSources]: {
      defaultMessage: 'Data Sources',
      description: 'Data Sources label',
    },
    [DataEmbassyPermissions.CanWriteDataSets]: {
      defaultMessage: 'Datasets',
      description: 'Datasets label',
    },
    [DataEmbassyPermissions.CanApproveVariantTwins]: {
      defaultMessage: 'Variant Twin Approval',
      description: 'Variant Twin Approval Label',
    },
    [DataEmbassyPermissions.CanWriteVariantTwins]: {
      defaultMessage: 'Variant Twins',
      description: 'Variant Twins Label',
    },
    [DataEmbassyPermissions.CanReversePseudonym]: {
      defaultMessage: 'Pseudonym Reversal',
      description: 'Pseudonym Reversal label',
    },
    [DataEmbassyPermissions.CanManageChangeRequests]: {
      defaultMessage: 'Change Request Approval',
      description: 'Change Requests label',
    },
    [DataEmbassyPermissions.CanManageProtectionRules]: {
      defaultMessage: 'Protection Rules',
      description: 'Protection Rules label',
    },
    [DataEmbassyPermissions.CanManageRiskScoreProfiles]: {
      defaultMessage: 'Risk Score Profile',
      description: 'Risk Score Profile label',
    },
    [DataEmbassyPermissions.CanManageTagAssignmentRules]: {
      defaultMessage: 'Tag Assignment Rules',
      description: 'Tag Assignment Rules label',
    },
    [DataEmbassyPermissions.CanManageAudit]: {
      defaultMessage: 'Audit',
      description: 'Audit label',
    },
    [DataEmbassyPermissions.CanManageRoles]: {
      defaultMessage: 'Roles & Permissions',
      description: 'Roles & Permissions label',
    },
    [DataEmbassyPermissions.CanManageTags]: {
      defaultMessage: 'Tag Management',
      description: 'Tag Management label',
    },
    [DataEmbassyPermissions.CanManageDetectionProfiles]: {
      defaultMessage: 'Detection Profiles',
      description: 'Detection Profiles label',
    },
    [DataEmbassyPermissions.CanApproveDetectionProfiles]: {
      defaultMessage: 'Detection Profile Approval',
      description: 'Detection Profile Approval label',
    },
    [DataEmbassyPermissions.CanManageClassificationProfiles]: {
      defaultMessage: 'Classification Profiles',
      description: 'Detection Profiles label',
    },
    [DataEmbassyPermissions.CanApproveClassificationProfiles]: {
      defaultMessage: 'Classification Profile Approval',
      description: 'Detection Profile Approval label',
    },
    [DataEmbassyPermissions.CanManagePolicy]: {
      defaultMessage: 'Protection Policy',
      description: 'Protection Policy label',
    },
    [DataEmbassyPermissions.CanApprovePolicy]: {
      defaultMessage: 'Approve Protection Policy',
      description: 'Protection Policy Approve label',
    },
  },
});
