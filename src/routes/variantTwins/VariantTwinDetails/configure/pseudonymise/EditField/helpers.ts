import {
  AbstractTransformation,
  ActionMeta,
  ApprovalStatus,
  CryptoStrategy,
  Field,
  LinkedTransformation,
  ProtectionRule,
  ProtectionRulePseudonymizeConfig,
  ProtectionStatus,
  PseudonymizeConfig,
  PseudonymizeType,
  Transformation,
} from 'api-gen/api';
import {
  PseudonymizedVariantTwinWithCorrectTranformations,
  TRANSFORMATION_TYPES,
} from 'models/variantTwins';
import {
  ASSOCIATIVE,
  KEYBASED,
  PROTECTION,
  RANDOM,
  RELINKABLE,
  REVERSIBLE,
  STORAGE,
} from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/constants';

export function capitalize(word: string): string {
  return word[0].toUpperCase() + word.slice(1);
}

export function generateKey(): string {
  const values = new Uint8Array(32);
  window.crypto.getRandomValues(values);
  return btoa(String.fromCharCode(...values));
}

export function generateHex(): string {
  const values = [...window.crypto.getRandomValues(new Uint8Array(16))];
  return values.map((v) => v.toString(16)).join('');
}

export function inferType(type?: PseudonymizeType): string {
  const isAssosciative =
    type === PseudonymizeType.Associative || type === PseudonymizeType.AssociativeReversible;
  return isAssosciative ? ASSOCIATIVE : RANDOM;
}

export function inferReversible(type?: PseudonymizeType): string {
  const isReversible =
    type === PseudonymizeType.AssociativeReversible || type === PseudonymizeType.RandomReversible;
  return isReversible ? REVERSIBLE : RELINKABLE;
}

export function inferOptimization(config?: PseudonymizeConfig): string | null {
  if (!config || config.type !== PseudonymizeType.AssociativeReversible) return null;
  const isProtectionOptimized =
    config.algorithm === CryptoStrategy.Random || config.algorithm === CryptoStrategy.HmacSha256;
  return isProtectionOptimized ? PROTECTION : STORAGE;
}

export function inferGenerationMethod(config?: PseudonymizeConfig): string | null {
  if (!config) return null;
  if (config.algorithm === CryptoStrategy.Random) return RANDOM;
  if (config.algorithm === CryptoStrategy.HmacSha256) return KEYBASED;
  return null;
}

export function inferPseudonymizeType(type: string, reversibility: string) {
  if (type === ASSOCIATIVE) {
    return reversibility === REVERSIBLE
      ? PseudonymizeType.AssociativeReversible
      : PseudonymizeType.Associative;
  }
  return reversibility === REVERSIBLE ? PseudonymizeType.RandomReversible : PseudonymizeType.Random;
}

export function inferAlgorithm(generationMethod?: null | string, optimizeFor?: null | string) {
  if (!generationMethod || !optimizeFor) return undefined;
  if (optimizeFor === STORAGE) {
    return CryptoStrategy.AssociativeEncryption;
  } // else Optimized for protection
  if (generationMethod === KEYBASED) {
    return CryptoStrategy.HmacSha256;
  } // else Random
  return CryptoStrategy.Random;
}

export function getDefaultValues(
  transformation: Transformation | LinkedTransformation,
  action?: ActionMeta
) {
  const linkedTransformation = transformation as LinkedTransformation;
  const normalTransformation = transformation as Transformation;
  const rootTransformation = linkedTransformation.parent ?? transformation;

  const pseudoValues = getDefaultPseudonymizationValues(
    undefined,
    rootTransformation.outputField.pseudonymizeConfig
  );

  const pseudonymizeOutputFieldName = linkedTransformation.parent
    ? linkedTransformation.isFieldNamePseudonymized
    : normalTransformation.outputField.isFieldNamePseudonymized;
  const includeInKScore = linkedTransformation.parent
    ? linkedTransformation.includeInRiskScore
    : normalTransformation.outputField.includeInRiskScore;
  const outputFieldName = linkedTransformation.parent
    ? linkedTransformation.outputFieldName
    : normalTransformation.outputField.name;

  return {
    pseudonymizeOutputFieldName,
    includeInKScore,
    outputFieldName,
    linkField: !!linkedTransformation.parent,
    parent: linkedTransformation.parent,
    protectionRuleId: rootTransformation.protectionRuleId,
    actionId: action?.id,
    actionName: action?.name,
    actionDescription: action?.description,
    config: toFormConfig(rootTransformation.configuration || {}, action),
    inputField: transformation.inputField.name,
    fieldSource: transformation.inputField.source,
    ...pseudoValues,
  };
}

const resetableFields = [
  'includeInKScore',
  'config',
  'pseudonymize',
  'pseudonymType',
  'reversibility',
  'optimizeFor',
  'generationMethod',
];

export function isResetable([property]: [string, unknown]) {
  return resetableFields.includes(property);
}

export type EditFieldFormValues = ReturnType<typeof getDefaultValues>;

export function getTransformationDefaults(
  transformation: Transformation
): Partial<EditFieldFormValues> {
  return {
    config: toFormConfig(transformation.configuration),
    includeInKScore: transformation.outputField.includeInRiskScore,
    pseudonymize: !!transformation.outputField.pseudonymizeConfig,
    pseudonymType: inferType(transformation.outputField.pseudonymizeConfig?.type),
    reversibility: inferReversible(transformation.outputField.pseudonymizeConfig?.type),
    optimizeFor: inferOptimization(transformation.outputField.pseudonymizeConfig),
    generationMethod: inferGenerationMethod(transformation.outputField.pseudonymizeConfig),
    blockSize: transformation.outputField.pseudonymizeConfig?.blockSize,
  };
}

export function getDefaultPseudonymizationValues(
  ruleConfig?: ProtectionRulePseudonymizeConfig,
  currentConfig?: PseudonymizeConfig
) {
  return {
    pseudonymize: !!currentConfig || !!ruleConfig,
    prefix: currentConfig?.prefix || ruleConfig?.prefix || '',
    key: currentConfig?.pseudonymizeKey?.key || generateKey(),
    pseudonymType: inferType(currentConfig?.type),
    reversibility: inferReversible(currentConfig?.type),
    optimizeFor: inferOptimization(currentConfig),
    generationMethod: inferGenerationMethod(currentConfig),
    format: currentConfig?.format || '',
    blockSize: currentConfig?.blockSize || 16,
  };
}

export function getDefaultPseudonymizationValuesForRule(
  ruleConfig?: ProtectionRulePseudonymizeConfig
) {
  return {
    pseudonymize: !!ruleConfig,
    prefix: ruleConfig?.prefix || '',
    key: generateKey(),
    pseudonymType: inferType(ruleConfig?.type),
    reversibility: inferReversible(ruleConfig?.type),
    optimizeFor: inferOptimization(ruleConfig),
    generationMethod: inferGenerationMethod(ruleConfig),
    format: ruleConfig?.format || '',
    blockSize: ruleConfig?.blockSize || 16,
  };
}

export function getRuleDefaults(rule: ProtectionRule): Partial<EditFieldFormValues> {
  const collapsedConfig = collapseRuleConfig(rule);
  return {
    config: toFormConfig(collapsedConfig),
    pseudonymize: !!rule.pseudonymizeConfig,
    prefix: rule.pseudonymizeConfig?.prefix || '',
    key: generateKey(),
    pseudonymType: inferType(rule.pseudonymizeConfig?.type),
    reversibility: inferReversible(rule.pseudonymizeConfig?.type),
    optimizeFor: inferOptimization(rule.pseudonymizeConfig),
    generationMethod: inferGenerationMethod(rule.pseudonymizeConfig),
    blockSize: rule.pseudonymizeConfig?.blockSize,
  };
}

// Rule & Action helpers
function getDefaultConfigValue(rule: ProtectionRule, configKey: string) {
  const config = rule.action.configuration || {};
  // If the protection rule does not specify a value, take the action config default
  if (typeof rule.configuration[configKey] === 'undefined') {
    return config[configKey]._default;
  }
  const ruleValue = rule.configuration[configKey];
  // If we have an inputFieldList, we must have a valid array
  if (config[configKey].inputType === 'inputFieldList' && !Array.isArray(ruleValue)) {
    return [];
  }
  return ruleValue;
}

export function collapseRuleConfig(rule: ProtectionRule) {
  const result = {};
  const config = rule.action.configuration || {};
  const configKeys = Object.keys(config);
  for (const key of configKeys) {
    result[key] = getDefaultConfigValue(rule, key);
  }
  return result;
}

export const getCurrentConfig = (
  currentConfig: PseudonymizedVariantTwinWithCorrectTranformations,
  transformationId: string
): AbstractTransformation | undefined => {
  return currentConfig.transformations.find((t) => t.transformationId === transformationId);
};

export function mergeTransformation(
  formValues: EditFieldFormValues,
  current?: AbstractTransformation
): Transformation | LinkedTransformation {
  if (!current) return {} as Transformation;

  const pseudonymizeConfig: PseudonymizeConfig = {
    type: inferPseudonymizeType(formValues.pseudonymType, formValues.reversibility),
    prefix: formValues.prefix,
    algorithm: inferAlgorithm(formValues.generationMethod, formValues.optimizeFor),
    blockSize: formValues.optimizeFor === STORAGE ? formValues.blockSize : undefined,
    pseudonymizeKey: {
      key: formValues.key,
      lastModifiedDate: new Date().toISOString(),
    },
    format: formValues.format,
  };

  const baseTransformation = {
    ...current,
    protectionRuleId: formValues.protectionRuleId,
    id: formValues.actionId || 'Unknown id',
    name: formValues.actionName || 'Unknown Action',
    configuration: formValues.config,
    outputField: {
      name: formValues.outputFieldName,
      includeInRiskScore: formValues.includeInKScore,
      isFieldNamePseudonymized: !!formValues.pseudonymizeOutputFieldName,
      pseudonymizeConfig: !formValues.pseudonymize ? undefined : pseudonymizeConfig,
    },
    approvalStatus: ApprovalStatus.NotRequired,
    inputField: {
      name: formValues.inputField,
      source: formValues.fieldSource,
    },
    protectionStatus: ProtectionStatus.ConfigurationImportedRuleNotNeeded,
  };

  return formValues.linkField
    ? {
        isFieldNamePseudonymized: !!formValues.pseudonymizeOutputFieldName,
        transformationId: baseTransformation.transformationId,
        parent: formValues.parent,
        includeInRiskScore: formValues.includeInKScore,
        outputFieldName: formValues.outputFieldName,
        inputField: baseTransformation.inputField,
        approvalStatus: ApprovalStatus.NotRequired,
        protectionStatus: ProtectionStatus.ConfigurationImportedRuleNotNeeded,
        type: TRANSFORMATION_TYPES.LINKED_TRANSFORMATION,
      }
    : baseTransformation;
}

export const getCorrectField = (fieldNameToCheck: string, schemaFields: Field[] = []): Field => {
  return schemaFields.find((schemaField) => schemaField['name'] === fieldNameToCheck)!;
};

// This is really annoying
export function toApiConfig(
  values: EditFieldFormValues['config'],
  action?: ActionMeta
): { [key: string]: object } {
  if (!action) {
    return values;
  }
  const clone: EditFieldFormValues['config'] = JSON.parse(JSON.stringify(values));
  const config = action.configuration || {};
  const configKeys = Object.keys(config);
  for (const key of configKeys) {
    if (config[key] && 'inputType' in config[key] && config[key].inputType === 'inputFieldList') {
      clone[key] = (clone[key] as Array<{ value: unknown }>).map((cv) => cv.value);
    }
  }

  return clone;
}

export function toFormConfig(values: { [key: string]: object }, action?: ActionMeta) {
  if (!action) {
    return values;
  }

  const clone = JSON.parse(JSON.stringify(values));
  const config = action.configuration || {};
  const configKeys = Object.keys(config);
  for (const key of configKeys) {
    if (config[key] && 'inputType' in config[key] && config[key].inputType === 'inputFieldList') {
      clone[key] = (clone[key] as Array<{ name: string; source: string }>).map((cv) => ({
        label: cv.name,
        value: cv,
      }));
    }
  }

  return clone;
}
