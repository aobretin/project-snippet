import type { Meta, StoryObj } from '@storybook/react';

import Switch from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'v5/Switch',
  component: Switch,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    disabled: false,
    label: 'Text label',
  },
};

export const Multiline: Story = {
  args: {
    disabled: false,
    label: 'multiline\ntext label',
  },
};

export const WithHint: Story = {
  args: {
    disabled: false,
    hint: 'Hint text',
  },
};

export const Grouped: Story = {
  args: { ...Default.args },
  render: function Render() {
    return (
      <>
        <div>
          <h3 className="text-black mb-2">Horizontal</h3>
          <div className="flex flex-row gap-2">
            <Switch label="one" />
            <Switch label="two" />
            <Switch label="three" />
          </div>
        </div>
        <div>
          <h3 className="text-black mb-2 mt-4">Vertical</h3>
          <div className="flex flex-col gap-2">
            <Switch label="one" />
            <Switch label="two" />
            <Switch label="three" />
          </div>
        </div>
      </>
    );
  },
};
