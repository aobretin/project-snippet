import type { Meta, StoryObj } from '@storybook/react';

import ProgressBar, { ProgressBarProps } from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
  title: 'v5/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: ProgressBarProps = {
  progress: 75,
  progressColor: 'bg-primary-blue-300',
};

export const Default: Story = {
  args: {
    ...defaultArgs,
  },
};
