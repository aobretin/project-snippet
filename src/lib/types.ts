import { PseudonymizedVariantTwinConfig, VariantTwinConfig } from 'api-gen/api';

export const SYNTHESIZE = 'SYNTHESIZE';
export const DEIDENTIFY = 'DEIDENTIFY';
export const SIMULATE = 'SIMULATE';
export const VARIANT_TWIN_SIMULATE = 'VARIANT_TWIN_SIMULATE';
export const PSEUDONYMIZE = 'PSEUDONYMIZE';

// Another magic string, this time used in VariantTwin.Config.Type
export const PSEUDONYMIZED = 'PSEUDONYMIZED';

export function isPseudonymizeConfig(
  config: VariantTwinConfig
): config is PseudonymizedVariantTwinConfig {
  return config.type === PSEUDONYMIZED;
}
