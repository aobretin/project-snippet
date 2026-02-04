import BasicRadio from 'components/basic/BasicRadio';
import { Controller, useFormContext } from 'react-hook-form';

import { Profile } from './CreateVariantTwin';

type ProfileOptionProps = {
  type: Profile;
  label: string;
  disabled?: boolean;
};

export default function ProfileOption({ type, label, disabled }: ProfileOptionProps) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name="profile"
      defaultValue={type}
      render={({ field }) => {
        return (
          <div className="flex align-baseline">
            <BasicRadio
              id={type}
              {...field}
              value={type}
              disabled={disabled}
              checked={field.value === type}
            />
            <label className="ml-2" htmlFor={type}>
              {label}
            </label>
          </div>
        );
      }}
    />
  );
}
