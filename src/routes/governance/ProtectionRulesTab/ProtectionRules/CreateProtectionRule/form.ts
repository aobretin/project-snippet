import { ProtectionRule } from 'api-gen/api';
import {
  optionsToFieldTags,
  optionsToJurisdictions,
  optionsToUseCases,
  getPseudoConfig,
} from './utils';
import {
  GenerationMethod,
  OptimizeFor,
  PseudonymType,
  RANDOM,
  RELINKABLE,
  Reversibility,
  STORAGE,
} from './constants';

export type NewRuleValues = {
  id: string;
  name: string;
  description: string;
  jurisdictions: Array<{ key: string; value: string }>;
  useCases: Array<{ key: string; value: string }>;
  fieldTypeTags: Array<{ key: string; value: string }>;
  action: { id: string; name: string; description?: string } | null;
  configuration: Record<string, string>;
  pseudonymize: boolean;
  pseudonymType: PseudonymType;
  reversibility: Reversibility;
  optimizeFor: OptimizeFor;
  generationMethod: GenerationMethod;
  prefix: string;
  blockSize: number;
  format: string;
  enabled: boolean;
};

export type StepOneValues = Pick<
  NewRuleValues,
  'name' | 'description' | 'jurisdictions' | 'useCases' | 'fieldTypeTags' | 'enabled'
>;
export type StepTwoValues = Omit<
  NewRuleValues,
  'name' | 'description' | 'jurisdictions' | 'useCases' | 'fieldTypeTags' | 'enabled'
>;

export const defaultValues: NewRuleValues = {
  id: '',
  name: '',
  description: '',
  jurisdictions: [],
  useCases: [],
  fieldTypeTags: [],
  action: null,
  configuration: {},
  pseudonymize: true,
  pseudonymType: RANDOM,
  reversibility: RELINKABLE,
  optimizeFor: STORAGE,
  generationMethod: RANDOM,
  prefix: 'RD-',
  blockSize: 16,
  format: '',
  enabled: false,
};

export function formToProtectionRulePayload(
  rulesetId: string,
  values: NewRuleValues
): ProtectionRule {
  return {
    id: values.id,
    action: values.action || { id: '', name: '' },
    // api-gen types are incorrect here. {[key: string]: object} should be {[key: string]: string}
    configuration: values.configuration as unknown as { [key: string]: object },
    displayName: values.name,
    fieldTags: optionsToFieldTags(values.fieldTypeTags),
    jurisdictions: optionsToJurisdictions(values.jurisdictions),
    protectionRuleSetId: rulesetId,
    useCases: optionsToUseCases(values.useCases),
    description: values.description,
    enabled: values.enabled,
    pseudonymizeConfig:
      (values.pseudonymize &&
        getPseudoConfig({
          type: values.pseudonymType,
          reversibility: values.reversibility,
          format: values.format,
          prefix: values.prefix,
          blockSize: values.blockSize,
          optimizeFor: values.optimizeFor,
          generationMethod: values.generationMethod,
        })) ||
      undefined,
  };
}
