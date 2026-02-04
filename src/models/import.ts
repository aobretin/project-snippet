import { ImportCollectionResponse, ImportRolesResponse } from 'api-gen/api';

export enum ImportResult {
  Success,
  Failure,
  Cancelled,
  Pending,
}

export enum ImportedEntityType {
  ProtectionRule = 'Protection Rules',
  ProtectionRuleSet = 'Protection Rules Set',
  Tags = 'Tags',
  Roles = 'Roles',
  RiskScoreProfile = 'Risk Score Profiles',
  TagAssignmentRule = 'Tag Assignment Rules',
  KAnonymityRules = 'K-Anonymity Rules',
}

export type DryRunSummary = {
  ready: boolean;
  imported: number;
  skipped: number;
  updated: number;
  failed: number;
  noChanges?: boolean;
  details?: ImportCollectionResponse | ImportRolesResponse;
};
