import type { Meta, StoryObj } from '@storybook/react';
import { fireEvent, within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

import Checkbox, { CheckboxProps } from './Checkbox';
import { useState } from 'react';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof Checkbox> = {
  title: 'v5/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: CheckboxProps = {};

export const Default: Story = {
  args: {
    ...defaultArgs,
  },
  argTypes: {
    label: {
      type: 'string',
      table: {
        type: {
          summary: 'string or ReactNode',
        },
      },
    },
  },
};

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const Indeterminate: Story = {
  args: {
    ...defaultArgs,
    indeterminate: true,
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
  },
};

export const ErrorMessage: Story = {
  args: {
    ...defaultArgs,
    error: true,
  },
};

export const Labeled: Story = {
  args: {
    ...defaultArgs,
    label: 'Label',
  },
};

export const Expanded: Story = {
  args: {
    ...defaultArgs,
    expanded: true,
  },
};

export const Collapsed: Story = {
  args: {
    ...defaultArgs,
    expanded: false,
  },
};

export const StorybookTest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox: HTMLInputElement = canvas.getByRole('checkbox');
    expect(checkbox.checked).toBeFalsy();

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBeTruthy();
  },
};

export const List: Story = {
  render: function Render() {
    const [optA, setOptA] = useState(false);
    const [optB, setOptB] = useState(false);
    const [optC, setOptC] = useState(false);

    return (
      <div>
        <Checkbox
          name="Opt1A"
          id="Opt1A"
          label="Option A"
          checked={optA}
          onChange={(e) => setOptA(e.target.checked)}
        />
        <Checkbox
          name="Opt1B"
          id="Opt1B"
          label="Option B"
          checked={optB}
          onChange={(e) => setOptB(e.target.checked)}
        />
        <Checkbox
          name="Opt1C"
          id="Opt1C"
          label="Option C"
          checked={optC}
          onChange={(e) => setOptC(e.target.checked)}
        />
      </div>
    );
  },
};

export const Nested: Story = {
  render: function Render() {
    const [expanded, setExpanded] = useState(true);
    const [optA, setOptA] = useState(false);
    const [optB, setOptB] = useState(false);
    const [optC, setOptC] = useState(false);

    function toggleGroup(val: boolean) {
      setOptA(val);
      setOptB(val);
      setOptC(val);
    }

    const count = [optA, optB, optC].filter((o) => !!o).length;
    const isIndeterminate = count > 0 && count < 3;

    return (
      <Checkbox
        name="group"
        id="group"
        label="Group"
        onChange={(e) => toggleGroup(e.target.checked)}
        indeterminate={isIndeterminate}
        checked={count > 0}
        expanded={expanded}
        onCollapse={() => setExpanded(false)}
        onExpand={() => setExpanded(true)}
      >
        <div className="pl-12">
          <Checkbox
            name="Opt2A"
            id="Opt2A"
            label="Option A"
            checked={optA}
            onChange={(e) => setOptA(e.target.checked)}
          />
          <Checkbox
            name="Opt2B"
            id="Opt2B"
            label="Option B"
            checked={optB}
            onChange={(e) => setOptB(e.target.checked)}
          />
          <Checkbox
            name="Opt2C"
            id="Opt2C"
            label="Option C"
            checked={optC}
            onChange={(e) => setOptC(e.target.checked)}
          />
        </div>
      </Checkbox>
    );
  },
};
