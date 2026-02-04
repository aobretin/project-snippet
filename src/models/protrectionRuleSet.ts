import { ProtectionRuleSet } from 'api-gen';

export type ProtectionRuleSetFormCreate = Omit<ProtectionRuleSet, 'created' | 'protectionRules'>;

export enum PseudonymType {
  Associative = 'ASSOCIATIVE',
  Random = 'RANDOM',
  AssociativeReversible = 'ASSOCIATIVE_REVERSIBLE',
  RandomReversible = 'RANDOM_REVERSIBLE',
}
