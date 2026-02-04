import type { Meta, StoryObj } from '@storybook/react';

import Radio, { RadioProps } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'v5/Radio',
  component: Radio,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: RadioProps = {
  id: 'defaultId',
  name: 'defaultGroupName',
  label: '',
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    id: 'defaultId',
    name: 'defaultGroupName',
  },
};

export const SelectedByDefault: Story = {
  args: {
    ...defaultArgs,
    id: 'SelectedByDefaultId',
    name: 'SelectedByDefaultName',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    id: 'DisabledId',
    name: 'DisabledName',
    disabled: true,
  },
};

export const DisabledAndSelected: Story = {
  args: {
    ...defaultArgs,
    id: 'DisabledAndSelectedId',
    name: 'DisabledAndSelectedName',
    defaultChecked: true,
    disabled: true,
  },
};

export const Label: Story = {
  args: {
    ...defaultArgs,
    id: 'LabelId',
    name: 'LabelName',
    label: 'Text label',
  },
};

export const ErrorMessage: Story = {
  args: {
    ...defaultArgs,
    id: 'ErrorId',
    name: 'ErrorName',
    hasError: true,
    label: 'Text label',
  },
};

export const MultilineLabel: Story = {
  render: function Render() {
    return (
      <div className={`w-[20%]`}>
        <Radio
          id={'multiLineId'}
          name={'multiLineName'}
          label={'Multiline label example'}
          defaultChecked
        />
      </div>
    );
  },
};

export const VerticalGroup: Story = {
  render: function Render() {
    return (
      <div>
        <Radio id={'id1'} name={'group1'} label={'Text label'} defaultChecked />
        <Radio id={'id2'} name={'group1'} label={'Text label'} />
        <Radio id={'id3'} name={'group1'} label={'Text label'} />
        <Radio id={'id4'} name={'group1'} label={'Text label'} disabled />
        <Radio id={'id4'} name={'group1'} label={'Text label'} />
      </div>
    );
  },
};

export const HorizontalGroup: Story = {
  render: function Render() {
    return (
      <div className={'flex'}>
        <Radio id={'id1'} name={'group1'} label={'Text label'} defaultChecked />
        <Radio id={'id2'} name={'group1'} label={'Text label'} />
        <Radio id={'id3'} name={'group1'} label={'Text label'} />
        <Radio id={'id4'} name={'group1'} label={'Text label'} disabled />
        <Radio id={'id4'} name={'group1'} label={'Text label'} />
      </div>
    );
  },
};
