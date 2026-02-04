import {
  ActionMeta,
  ConfigurationProperty,
  CryptoStrategy,
  MetaDataCategory,
  ProtectionRulePseudonymizeConfig,
  PseudonymizeType,
} from 'api-gen/api';
import {
  ASSOCIATIVE,
  GenerationMethod,
  OptimizeFor,
  PROTECTION,
  PseudonymType,
  RANDOM,
  RELINKABLE,
  REVERSIBLE,
  Reversibility,
  STORAGE,
  KEYBASED,
} from './constants';

// Fields with input types other than these will be discarded
const ConfigurableInputTypes = ['string', 'long', 'double'];

export function filterConfigurable(config: Record<string, ConfigurationProperty> | undefined) {
  if (!config) {
    return config;
  }
  const clone: Record<string, ConfigurationProperty> = JSON.parse(JSON.stringify(config));
  for (const prop of Object.keys(config)) {
    const inputType = clone[prop].inputType || '';
    if (!ConfigurableInputTypes.includes(inputType.toLowerCase())) {
      delete clone[prop];
    }
  }
  return clone;
}

// Magic list of required configurations from v4
export function isRequired(fieldName: string): boolean {
  return [
    'width',
    'lowThreshold',
    'highThreshold',
    'count',
    'magnitude',
    'inputFormat',
    'multiplier',
    'fields',
  ].includes(fieldName);
}

export function getDefaultConfig(action: ActionMeta) {
  const newDefaults = {};
  for (const key in action.configuration) {
    const val = action.configuration[key]['default'];
    newDefaults[key] = val || '';
  }
  return newDefaults;
}

function getPseudoType(type: PseudonymType, reversibility: Reversibility): PseudonymizeType {
  if (type === ASSOCIATIVE && reversibility === REVERSIBLE) {
    return PseudonymizeType.AssociativeReversible;
  }
  if (type === ASSOCIATIVE && reversibility === RELINKABLE) {
    return PseudonymizeType.Associative;
  }
  if (type === RANDOM && reversibility === REVERSIBLE) {
    return PseudonymizeType.RandomReversible;
  }
  if (type === RANDOM && reversibility === RELINKABLE) {
    return PseudonymizeType.Random;
  }
  throw new Error('invalid combination of pseudonym type and reversibility!');
}

function getBlockSize(optimizeFor: OptimizeFor, blockSize: number) {
  if (optimizeFor === PROTECTION) {
    return {};
  }
  return { blockSize };
}

function getAlgorithm(optimizeFor: OptimizeFor, generationMethod: GenerationMethod) {
  if (optimizeFor === STORAGE) {
    return {};
  }
  if (generationMethod === RANDOM) {
    return { algorithm: CryptoStrategy.Random };
  }
  return { algorithm: CryptoStrategy.HmacSha256 };
}

function getOptions(
  type: PseudonymizeType,
  format: string,
  prefix: string,
  optimizeFor: OptimizeFor,
  generationMethod: GenerationMethod,
  blockSize: number
): Pick<ProtectionRulePseudonymizeConfig, 'algorithm' | 'blockSize' | 'format' | 'prefix'> {
  switch (type) {
    case PseudonymizeType.Associative:
    case PseudonymizeType.Random:
      return {
        format,
        prefix,
      };
    case PseudonymizeType.AssociativeReversible:
      return {
        prefix,
        ...getAlgorithm(optimizeFor, generationMethod),
        ...getBlockSize(optimizeFor, blockSize),
      };
    case PseudonymizeType.RandomReversible:
      return {
        prefix,
      };
  }
  return {
    // algorithm: CryptoStrategy.Random,
  };
}

type GetPseudoConfigParams = {
  type: PseudonymType;
  reversibility: Reversibility;
  optimizeFor: OptimizeFor;
  generationMethod: GenerationMethod;
  format: string;
  prefix: string;
  blockSize: number;
};
export function getPseudoConfig({
  type,
  reversibility,
  format,
  blockSize,
  prefix,
  optimizeFor,
  generationMethod,
}: GetPseudoConfigParams): ProtectionRulePseudonymizeConfig {
  const pType = getPseudoType(type, reversibility);
  return {
    type: pType,
    ...getOptions(pType, format, prefix, optimizeFor, generationMethod, blockSize),
  };
}

function optionsToMeta(category: MetaDataCategory) {
  return function (options: Array<{ key: string; value: string }>) {
    return options.map(({ key, value }) => ({ category, _id: key, value }));
  };
}

export const optionsToUseCases = optionsToMeta(MetaDataCategory.UseCase);
export const optionsToFieldTags = optionsToMeta(MetaDataCategory.FieldType);
export const optionsToJurisdictions = optionsToMeta(MetaDataCategory.Jurisdiction);

/**Rules
%d decimal digit between 0 and 9
%x hexadecimal digit between 0 and f
%c lower case character
%C upper case character
%s lower/upper case alpha character
%w lower/upper case character or integer digit
 */
const validSpecifiers = ['d', 'x', 'c', 'C', 's', 'w'];
export function isValidFormat(format: string): boolean {
  for (let i = 0; i < format?.length; i++) {
    if (format.charAt(i) !== '%') {
      continue;
    }
    const nextIndex = i + 1;
    if (nextIndex >= format.length || !validSpecifiers.includes(format.charAt(nextIndex))) {
      return false;
    }
  }
  return true;
}

// These are used for update

function getOptimizeForAndGenerationMethod(algorithm: CryptoStrategy): {
  optimizeFor?: OptimizeFor;
  generationMethod?: GenerationMethod;
} {
  switch (algorithm) {
    case CryptoStrategy.HmacSha256:
      return {
        optimizeFor: PROTECTION,
        generationMethod: KEYBASED,
      };
    case CryptoStrategy.Random:
      return {
        optimizeFor: PROTECTION,
        generationMethod: RANDOM,
      };
    case null:
      return {};
    default:
      return {
        optimizeFor: STORAGE,
        generationMethod: undefined,
      };
  }
}

export function getPseudoConfigElements(config: ProtectionRulePseudonymizeConfig): {
  pseudonymType?: PseudonymType;
  reversibility?: Reversibility;
  optimizeFor?: OptimizeFor;
  generationMethod?: GenerationMethod;
} {
  const configType = config?.type;
  const configAlgorithm = config?.algorithm as CryptoStrategy;

  switch (configType) {
    case PseudonymizeType.AssociativeReversible:
      return {
        pseudonymType: 'associative',
        reversibility: 'reversible',
        optimizeFor: getOptimizeForAndGenerationMethod(configAlgorithm).optimizeFor,
        generationMethod: getOptimizeForAndGenerationMethod(configAlgorithm).generationMethod,
      };
    case PseudonymizeType.Associative:
      return { pseudonymType: 'associative', reversibility: 'relinkable' };
    case PseudonymizeType.RandomReversible:
      return { pseudonymType: 'random', reversibility: 'reversible' };
    case PseudonymizeType.Random:
      return { pseudonymType: 'random', reversibility: 'relinkable' };
    case undefined:
      return {};
    default:
      throw new Error('Invalid pseudonym config!');
  }
}
