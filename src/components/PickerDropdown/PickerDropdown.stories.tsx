import type { Meta, StoryObj } from '@storybook/react';

import PickerDropdown from './PickerDropdown';
import { useState } from 'react';
import { SingleValue, MultiValue } from 'react-select';

const meta: Meta<typeof PickerDropdown> = {
  title: 'v5/PickerDropdown',
  component: PickerDropdown,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className=" h-[300px] overflow-auto p-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

interface Option {
  label: string;
  value: string;
  key: string;
}

const options = [
  { label: 'Option 1', value: 'Option 1', key: '1' },
  { label: 'Option 2', value: 'Option 2', key: '2' },
];

function Render({
  isMulti = false,
  disabled,
  required,
  hasError,
  hint,
}: {
  isMulti?: boolean;
  disabled?: boolean;
  required?: boolean;
  hasError?: boolean;
  hint?: string;
}) {
  const [value, setValue] = useState<SingleValue<Option> | MultiValue<Option>>();

  return (
    <PickerDropdown
      options={options}
      value={value}
      onChange={(v) => setValue(v)}
      placeholder="Placeholder"
      name="picker-dropdown"
      isMulti={isMulti}
      disabled={disabled}
      required={required}
      hasError={hasError}
      hint={hint}
    />
  );
}

export const Default: Story = {
  render: () => Render({}),
};

export const WithMulti: Story = {
  render: () => Render({ isMulti: true }),
};

export const WithDisabled: Story = {
  render: () => Render({ disabled: true }),
};

export const WithRequired: Story = {
  render: () => Render({ required: true }),
};

export const WithHint: Story = {
  render: () => Render({ hint: 'Some hint' }),
};

export const WithError: Story = {
  render: () => Render({ hint: 'Some errro', hasError: true }),
};
