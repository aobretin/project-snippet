export const ASSOCIATIVE = 'associative';
export const PROTECTION = 'protection';
export const STORAGE = 'storage';
export const RELINKABLE = 'relinkable';
export const REVERSIBLE = 'reversible';
export const RANDOM = 'random';
export const KEYBASED = 'key-based';

export type PseudonymType = typeof RANDOM | typeof ASSOCIATIVE;
export type Reversibility = typeof REVERSIBLE | typeof RELINKABLE;
export type OptimizeFor = typeof PROTECTION | typeof STORAGE;
export type GenerationMethod = typeof RANDOM | typeof KEYBASED;
