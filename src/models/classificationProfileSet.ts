import { ClassificationSet } from 'api-gen';

export type ClassificationProfileSetFormCreate = Omit<
  ClassificationSet,
  'created' | 'profilesCount'
>;
