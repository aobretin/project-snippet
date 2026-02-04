import type { Meta, StoryObj } from '@storybook/react';

import Button, { ButtonProps } from './Button';
import { useState } from 'react';
import { PlayIcon } from '@heroicons/react/20/solid';

const meta: Meta<typeof Button> = {
  title: 'v5/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: ButtonProps = {
  children: '',
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    children: 'Default',
    ref: undefined,
  },
};

export const Primary: Story = {
  args: {
    ...defaultArgs,
    variant: 'primary',
    children: 'Primary',
    ref: undefined,
  },
};

export const Secondary: Story = {
  args: {
    ...defaultArgs,
    variant: 'secondary',
    children: 'Secondary',
    ref: undefined,
  },
};

export const Outlined: Story = {
  args: {
    ...defaultArgs,
    variant: 'outlined',
    children: 'Outlined',
    ref: undefined,
  },
};

export const Ghost: Story = {
  args: {
    ...defaultArgs,
    variant: 'ghost',
    children: 'Ghost',
    ref: undefined,
  },
};

export const Large: Story = {
  args: {
    ...defaultArgs,
    size: 'L',
    children: 'Large',
    ref: undefined,
  },
};

export const Medium: Story = {
  args: {
    ...defaultArgs,
    size: 'M',
    children: 'Medium',
    ref: undefined,
  },
};

export const Small: Story = {
  args: {
    ...defaultArgs,
    size: 'S',
    children: 'Small',
    ref: undefined,
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
    children: 'Disabled',
    ref: undefined,
  },
};

export const Loading: Story = {
  args: {
    ...defaultArgs,
    isLoading: true,
    children: 'Loading',
    ref: undefined,
  },
};

export const IconButton: Story = {
  args: {
    ...defaultArgs,
    isIconButton: true,
    children: <PlayIcon strokeWidth={2} className="h-5 w-5" />,
    ref: undefined,
  },
};

export const MultiAction: Story = {
  args: {
    ...defaultArgs,
    hasMultiActions: true,
    children: 'Multi Action',
    ref: undefined,
  },
};

export const MultiActionWithIcon: Story = {
  args: {
    ...defaultArgs,
    hasMultiActions: true,
    ref: undefined,
    children: (
      <>
        <PlayIcon strokeWidth={2} className="h-5 w-5" />
        Multi Action
      </>
    ),
  },
};

export const ButtonWithAction: Story = {
  render: function Render() {
    const [count, setCount] = useState<number>(0);

    return <Button onClick={() => setCount(count + 1)}>Count is {count}</Button>;
  },
};
