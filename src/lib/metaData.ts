import { MetaData } from 'api-gen';
import { GroupedMetaData } from 'models/metaData';
import groupBy from 'lodash.groupby';
import { NO_VALUE_PLACEHOLDER } from './constants';

export const castSetToArray = <T>(setCollection: Set<T>): T[] => {
  return setCollection as unknown as T[];
};

export const castArrayToSet = <T>(setCollection: Array<T>): Set<T> => {
  return setCollection as unknown as Set<T>;
};

export const groupMetaData = (list: MetaData[]): GroupedMetaData => {
  return groupBy(list, 'category') as GroupedMetaData;
};

export const extractMetaDataValuesAndJoin = (metaData?: MetaData[]): string => {
  if (!metaData?.length) return NO_VALUE_PLACEHOLDER;

  return metaData.map((item) => item.value).join(', ');
};
