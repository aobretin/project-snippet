import { MetaData, MetaDataCategory } from 'api-gen';
import { DropdownOptions } from './global';

export interface GroupedMetaData {
  [group: string]: MetaData[];
}

export interface MetaDataDropdownOptions extends DropdownOptions {
  category: MetaDataCategory;
}
