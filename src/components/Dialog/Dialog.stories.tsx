import type { Meta, StoryObj } from '@storybook/react';

import Dialog from './Dialog';
import Button from 'components/Button/Button';
import { PlayIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';

const meta: Meta<typeof Dialog> = {
  title: 'v5/Dialog',
  component: Dialog,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

function Render({
  icon = null,
  isScrollable = false,
}: {
  icon?: React.ReactNode;
  isScrollable?: boolean;
}) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Dialog title"
        icon={icon}
        actions={
          <div className="flex gap-2">
            <Button onClick={() => setOpen(false)} size="S" variant="outlined">
              Cancel
            </Button>

            <Button size="S">Confirm</Button>
          </div>
        }
        isScrollable={isScrollable}
      >
        <div>Dialog content</div>
      </Dialog>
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

export const WithScroll: Story = {
  render: () => Render({ isScrollable: true }),
};
