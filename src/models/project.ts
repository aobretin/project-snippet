import { ProjectRequest } from 'api-gen';
import { DropdownOptions } from './global';

export type ProjectFormCreate = Omit<
  ProjectRequest,
  '_id' | 'dataSources' | 'dataTransformers' | 'accessGroups' | 'startDate'
> & {
  accessGroups: DropdownOptions[];
  startDate?: string[];
};
