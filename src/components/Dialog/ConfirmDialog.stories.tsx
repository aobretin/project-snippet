import type { Meta, StoryObj } from '@storybook/react';

import ConfirmDialog from './ConfirmDialog';
import { PlayIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import Button from 'components/Button/Button';
import TestProviders from 'test-utils/TestProviders';

const meta: Meta<typeof ConfirmDialog> = {
  title: 'v5/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TestProviders>
        <Story />
      </TestProviders>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

function Render({
  icon = null,
  word,
  hasConfirm,
}: {
  icon?: React.ReactNode;
  word?: string;
  hasConfirm?: boolean;
}) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
      <ConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        text="Dialog Confirm text"
        title="Dialog Confirm title"
        confirmWord={word}
        hasConfirm={hasConfirm}
        icon={icon}
        confirmButtonAction={() => setOpen(false)}
        confirmButtonText="Confirm"
      />
      <Button onClick={() => setOpen(true)}>Open me</Button>
    </>
  );
}

export const Default: Story = {
  render: () => Render({}),
};

export const WithIcon: Story = {
  render: () => Render({ icon: <PlayIcon /> }),
};

export const WithOtherConfirmWord: Story = {
  render: () => Render({ word: 'Confirm me' }),
};

export const WithNoConfirm: Story = {
  render: () => Render({ hasConfirm: false }),
};
