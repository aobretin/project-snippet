import type { Meta, StoryObj } from '@storybook/react';

import Table from './Table';
import { formatDate } from 'components/Datepicker/utils';

const meta: Meta<typeof Table> = {
  title: 'v5/Table',
  component: Table,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {
  args: {
    multiselect: true,
    headers: [
      {
        name: 'Project name',
        label: 'Project name',
      },
      {
        name: 'Report name',
        label: 'Report name',
      },
      {
        name: 'Source data',
        label: 'Source data',
      },
      {
        name: 'Field name',
        label: 'Field name',
      },
      {
        name: 'Report started',
        label: 'Report started',
      },
      {
        name: 'Status',
        label: 'Status',
      },
    ],
    rows: [
      {
        name: 'project1',
        report: 'report1',
        sourceData: 'source1',
        fieldName: 'field1',
        reportStarted: formatDate(new Date()),
        status: 'Completed',
      },
      {
        name: 'project2',
        report: 'report2',
        sourceData: 'source2',
        fieldName: 'field2',
        reportStarted: formatDate(new Date()),
        status: 'In progress',
      },
      {
        name: 'project3',
        report: 'report3',
        sourceData: 'source3',
        fieldName: 'field3',
        reportStarted: formatDate(new Date()),
        status: 'Cancelled',
      },
      {
        name: 'a really really really really long project4',
        report: 'a really really really really long report4',
        sourceData: 'a really really really really long source4',
        fieldName: 'a really really really really long field4',
        reportStarted: formatDate(new Date()),
        status: 'Cancelled',
      },
    ],
  },
};
