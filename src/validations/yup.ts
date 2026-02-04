import { MetaDataCategory } from 'api-gen/api';
import { MetaDataDropdownOptions } from 'models/metaData';
import * as yup from 'yup';

export const YupMetaDataOption: yup.ObjectSchema<MetaDataDropdownOptions> = yup.object({
  category: yup.mixed<MetaDataCategory>().oneOf(Object.values(MetaDataCategory)).required(),
  key: yup.string(),
  label: yup.string().required(),
  value: yup.string().required(),
});

export const YupMetaDataOptionArray = yup.array(YupMetaDataOption);
