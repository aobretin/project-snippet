import type { Meta, StoryObj } from '@storybook/react';

import Datepicker, { DatepickerProps } from './Datepicker';
import TestProviders from 'test-utils/TestProviders';

const meta: Meta<typeof Datepicker> = {
  title: 'v5/Datepicker',
  component: Datepicker,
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

const now = new Date();
const defaultDate = new Date(now.setDate(now.getDate() + 7));

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: DatepickerProps = {
  standalone: true,
};

export const Default: Story = {
  args: {
    ...defaultArgs,
  },
};

export const Single: Story = {
  args: {
    ...defaultArgs,
  },
};

export const Range: Story = {
  args: {
    ...defaultArgs,
    mode: 'range',
  },
};

export const RangeWithDouble: Story = {
  args: {
    ...defaultArgs,
    mode: 'range',
    isDouble: true,
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
  },
};

export const DefaultDate: Story = {
  args: {
    ...defaultArgs,
    defaultDates: [defaultDate],
  },
};

export const WithInput: Story = {
  args: {
    ...defaultArgs,
    standalone: false,
  },
};
