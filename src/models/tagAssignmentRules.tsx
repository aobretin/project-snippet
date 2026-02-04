import { MetaData } from 'api-gen/api';

export type AddEditTagAssignmentRulesFormType = {
  description?: string;
  enabled: boolean;
  fieldNames: MetaData[];
  fieldTags: MetaData[];
  name: string;
};
