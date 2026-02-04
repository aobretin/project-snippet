import type { Meta, StoryObj } from '@storybook/react';

import { Loader } from './Loader';
import TestProviders from 'test-utils/TestProviders';

const meta: Meta<typeof Loader> = {
  title: 'v5/Loader',
  component: Loader,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TestProviders>
        <div className="flex h-96 overflow-auto p-2">
          <Story />
        </div>
      </TestProviders>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
