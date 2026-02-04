import type { Meta, StoryObj } from '@storybook/react';

import Chip, { ChipProps } from './Chip';
import { useState } from 'react';
import { PlayIcon } from '@heroicons/react/20/solid';
import Button from 'components/Button/Button';

const meta: Meta<typeof Chip> = {
  title: 'v5/Chip',
  component: Chip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: ChipProps = {
  value: '',
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    value: 'Default',
  },
};

export const Filled: Story = {
  args: {
    ...defaultArgs,
    variant: 'filled',
    value: 'Filled',
  },
};

export const Outlined: Story = {
  args: {
    ...defaultArgs,
    variant: 'outlined',
    value: 'Outlined',
  },
};

export const Large: Story = {
  args: {
    ...defaultArgs,
    size: 'L',
    value: 'Large',
  },
};

export const Small: Story = {
  args: {
    ...defaultArgs,
    size: 'S',
    value: 'Small',
  },
};

export const IconChip: Story = {
  args: {
    ...defaultArgs,
    icon: <PlayIcon />,
    value: 'Icon Chip',
  },
};

export const Truncated: Story = {
  args: {
    ...defaultArgs,
    size: 'S',
    value: 'LongTextLongTextLongTextLongText',
  },
};

export const DismissableChip: Story = {
  args: {
    ...defaultArgs,
  },
  render: function Render() {
    const [isChipOpen, setIsChipOpen] = useState<boolean>(true);

    return (
      <>
        {!isChipOpen && (
          <Button size="S" onClick={() => setIsChipOpen(true)}>
            Open Chip
          </Button>
        )}
        <Chip open={isChipOpen} value="Dismissable" onClose={() => setIsChipOpen(false)} />
      </>
    );
  },
};
