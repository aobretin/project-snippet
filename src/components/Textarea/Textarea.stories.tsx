import type { Meta, StoryObj } from '@storybook/react';

import Textarea, { TextareaProps } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'v5/Textarea',
  component: Textarea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: TextareaProps = {
  label: 'Story Textarea',
  name: 'story-textarea',
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    label: 'Default Textarea',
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
