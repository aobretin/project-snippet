import type { Meta, StoryObj } from '@storybook/react';

import Select, { SelectProps } from './Select';

const meta: Meta<typeof Select> = {
  title: 'v5/Select',
  component: Select,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="h-96 overflow-auto p-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: SelectProps = {
  label: 'Story Select',
  options: [
    { label: 'Test label', value: 'test' },
    { label: 'Test label 2', value: 'test2' },
  ],
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    label: 'Default Select',
  },
};

export const Large: Story = {
  args: {
    ...defaultArgs,
    size: 'large',
    label: 'Large',
  },
};

export const Medium: Story = {
  args: {
    ...defaultArgs,
    size: 'medium',
    label: 'Medium',
  },
};

export const Small: Story = {
  args: {
    ...defaultArgs,
    size: 'small',
    label: 'Small',
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
    label: 'Disabled',
  },
};

export const WithHint: Story = {
  args: {
    ...defaultArgs,
    hint: 'Just a hint',
  },
};

export const Required: Story = {
  args: {
    ...defaultArgs,
    required: true,
    label: 'Required',
  },
};

export const WithError: Story = {
  args: {
    ...defaultArgs,
    error: true,
    hint: 'Error hint',
    label: 'Errored',
  },
};
