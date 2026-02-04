import type { Meta, StoryObj } from '@storybook/react';

import TruncatedText, { TruncatedTextProps } from './TruncatedText';

const meta: Meta<typeof TruncatedText> = {
  title: 'v5/TruncatedText',
  component: TruncatedText,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: TruncatedTextProps = {
  text: 'Long Truncated Text ',
};

export const Default: Story = {
  args: { ...defaultArgs, text: 'Long Truncated Text '.repeat(20) },
};

export const ShortText: Story = {
  render: function Render() {
    return <TruncatedText text={'Short text'} />;
  },
};

export const ResizeText: Story = {
  render: function Render() {
    return (
      <TruncatedText
        text={
          'A tooltip will appear for this text only by resizing it. Try make the screen smaller.'
        }
      />
    );
  },
};

export const MultiLine: Story = {
  render: function Render() {
    return (
      <div className="flex-1 overflow-hidden">
        <TruncatedText text={'Long Truncated Text '.repeat(40)} multiLine={3} />
      </div>
    );
  },
};
