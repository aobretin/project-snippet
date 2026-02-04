import type { Meta, StoryObj } from '@storybook/react';

import Input, { InputProps } from './Input';
import { PlayIcon } from '@heroicons/react/20/solid';

const meta: Meta<typeof Input> = {
  title: 'v5/Input',
  component: Input,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: InputProps = {
  label: 'Story Input',
  name: 'story-input',
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    label: 'Default Input',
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

export const IconButtonLeft: Story = {
  args: {
    ...defaultArgs,
    iconLeft: <PlayIcon />,
  },
};

export const IconButtonRight: Story = {
  args: {
    ...defaultArgs,
    iconRight: <PlayIcon />,
  },
};

export const IconButtonLeftRight: Story = {
  args: {
    ...defaultArgs,
    iconLeft: <PlayIcon />,
    iconRight: <PlayIcon />,
  },
};
