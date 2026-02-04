import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import { PickerDropdownProps } from 'components/PickerDropdown/PickerDropdown';
import FormPickerDropdown from './FormPickerDropdown';
import { MetaData, MetaDataCategory } from 'api-gen';
import { useMetaData } from 'hooks/metaData/useMetaData';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';
import { sortAlphabeticallyAscending } from 'lib/utils';
import { MetaDataDropdownOptions } from 'models/metaData';

interface FormMetaDataSelectorProps
  extends Omit<PickerDropdownProps<MetaDataDropdownOptions>, 'options'> {
  type: MetaDataCategory;
  defaultValue?: MetaDataDropdownOptions[];
}

export const mapOptionForMetaData = (metadata: MetaData): MetaDataDropdownOptions => {
  return {
    key: metadata._id,
    label: metadata.value,
    value: metadata.value,
    category: metadata.category,
  };
};

export const mapOptionsForMetaData = (metaDataCollection: MetaData[]): MetaDataDropdownOptions[] =>
  metaDataCollection.map(mapOptionForMetaData);

export default function FormMetaDataSelector(props: FormMetaDataSelectorProps) {
  const { type, defaultValue, ...generalProps } = props;
  const { setValue, getValues } = useFormContext();
  const { getMetaDataByCategory, handleAddMetaData, isLoading } = useMetaData();

  const availableMetaData = getMetaDataByCategory(type);

  const options = sortAlphabeticallyAscending(mapOptionsForMetaData(availableMetaData), 'label');
  const existingTags = useMemo(() => options.map((o) => o.value.toLowerCase()), [options]);

  const handeCreateOptions = (newValue: string) => {
    handleAddMetaData(newValue, type, {
      onSuccess: (data) => {
        const formattedNewData = mapOptionForMetaData(data);

        setValue(
          props.name,
          props.isMulti ? [formattedNewData, ...getValues(props.name)] : formattedNewData
        );
      },
    });
  };

  const handleValidNewOptions = (inputValue: string) => {
    return inputValue?.length > 0 && !existingTags.includes(inputValue.toLowerCase());
  };

  return (
    <FormPickerDropdown
      options={options}
      isValidNewOption={handleValidNewOptions}
      onCreateOption={handeCreateOptions}
      isLoading={isLoading}
      defaultValue={defaultValue}
      maxInputLength={MAX_INPUT_NAME_LENGTH}
      {...generalProps}
    />
  );
}
