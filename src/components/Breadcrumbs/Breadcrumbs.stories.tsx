import type { Meta, StoryObj } from '@storybook/react';
import Breadcrumbs from './Breadcrumbs';

const defaultData = [
  { currentRoute: '/projects/create/123', label: 'projects', link: '/projects' },
  { currentRoute: '/projects/create/123', label: 'create', link: '/projects/create' },
  { currentRoute: '/projects/create/123', label: '123', link: '/projects/create/123' },
];
// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof Breadcrumbs> = {
  title: 'v5/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs = { data: defaultData };

export const Default: Story = {
  args: {
    ...defaultArgs,
  },
};
