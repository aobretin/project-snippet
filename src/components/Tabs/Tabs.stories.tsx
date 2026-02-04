import { ReactNode, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Cog6ToothIcon, Square3Stack3DIcon, UserCircleIcon } from '@heroicons/react/24/solid';
import Tabs, { TabsProps } from './Tabs';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof Tabs> = {
  title: 'v5/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultData = [
  {
    label: 'Tab 1',
    value: 'first',
  },
  {
    label: 'Tab 2',
    value: 'second',
  },
  {
    label: 'Tab 3',
    value: 'third',
  },
];

const complexData = [
  {
    label: 'First Tab',
    value: 'first',
    content: `This is the first tab.`,
    leftIcon: <Square3Stack3DIcon />,
    rightIcon: <UserCircleIcon />,
    badgeContent: 15,
  },
  {
    label: 'Second Tab',
    value: 'second',
    content: `This is the second tab.`,
    disabled: true,
    rightIcon: <UserCircleIcon />,
    badgeContent: 2,
  },
  {
    label: 'Third tab',
    value: 'third',
    content: `This is the third tab.`,
    leftIcon: <Cog6ToothIcon />,
    badgeContent: 5,
  },
  {
    label: 'Forth tab',
    value: 'forth',
    content: `This is the forth tab.`,
    rightIcon: <UserCircleIcon />,
  },
  {
    label: 'Fifth tab',
    value: 'fifth',
    content: <button>This is the fifth tab</button>,
    leftIcon: <Square3Stack3DIcon />,
  },
];

const defaultArgs: TabsProps = {
  data: [],
  activeTab: '',
  onTabChange: () => ({}),
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    data: defaultData,
  },
  argTypes: {
    data: {
      table: {
        type: {
          summary: 'Array<{ label: string, value: string }>',
        },
      },
    },
  },
};

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    data: [
      {
        label: 'Disabled',
        value: 'disabled',
        disabled: true,
      },
    ],
  },
};

export const Active: Story = {
  args: {
    ...defaultArgs,
    activeTab: 'active',
    data: [
      {
        label: 'Active Tab',
        value: 'active',
      },
    ],
  },
};

export const TextContent: Story = {
  args: {
    ...defaultArgs,
    activeTab: 'textContent',
    data: [
      {
        label: 'Tab with text content',
        value: 'textContent',
        content: 'This tab has a text content',
      },
    ],
  },
};

export const ElementContent: Story = {
  args: {
    ...defaultArgs,
    activeTab: 'elementContent',
    data: [
      {
        label: 'Tab with element content',
        value: 'elementContent',
        content: (
          <>
            <button color={'blue'}>Button</button>
            <p>This tab has a button in content</p>
          </>
        ),
      },
    ],
  },
};

export const Counter: Story = {
  args: {
    ...defaultArgs,
    data: [
      { ...defaultData[0], badgeContent: 1 },
      { ...defaultData[1], badgeContent: 1 },
      { ...defaultData[2], badgeContent: 1 },
    ],
    activeTab: defaultData.map((tabData) => tabData.value)[0],
  },
};

export const IconLeft: Story = {
  args: {
    ...defaultArgs,
    data: [
      {
        label: 'Icon Left Tab',
        value: 'leftIcon',
        leftIcon: <Square3Stack3DIcon />,
      },
    ],
  },
};

export const IconRight: Story = {
  args: {
    ...defaultArgs,
    data: [
      {
        label: 'Icon Right Tab',
        value: 'rightIcon',
        rightIcon: <UserCircleIcon />,
      },
    ],
  },
};

export const DoubleIcon: Story = {
  args: {
    ...defaultArgs,
    data: [
      {
        label: 'Double Icon Tab',
        value: 'doubleIcon',
        leftIcon: <Cog6ToothIcon />,
        rightIcon: <Square3Stack3DIcon />,
      },
    ],
  },
};

export const PrimaryTabs: Story = {
  render: function Render() {
    const [activeTab, setActiveTab] = useState('first');

    return (
      <div>
        <Tabs data={complexData} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  },
};

export const ClassicTabs: Story = {
  render: function Render() {
    const [activeTab, setActiveTab] = useState('first');

    return (
      <div>
        <Tabs
          data={complexData}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant={'classic'}
        />
      </div>
    );
  },
};

export const PrimaryTabsInClassicTabs: Story = {
  render: function Render() {
    const [activeTabClassic, setActiveTabClassic] = useState('first');
    const [activeTabPrimary, setActiveTabPrimary] = useState('second');

    const returnMockDataClassic = (
      tab1Content: ReactNode,
      tab2Content: ReactNode,
      tab3Content: ReactNode
    ) => {
      return [
        {
          label: 'Tab 1',
          value: 'first',
          content: tab1Content,
        },
        {
          label: 'Tab 2',
          value: 'second',
          content: tab2Content,
        },
        {
          label: 'Tab 3',
          value: 'third',
          content: tab3Content,
        },
      ];
    };
    const buttonElement = <button>Button</button>;
    const textElement = <p>This is a description</p>;
    const defaultDataWithContent = defaultData.map((tabData) => {
      return { ...tabData, content: <p>Content Placeholder</p> };
    });

    const primaryTabs = (
      <div>
        <Tabs
          data={defaultDataWithContent}
          activeTab={activeTabPrimary}
          onTabChange={setActiveTabPrimary}
          variant={'primary'}
        />
      </div>
    );

    return (
      <div className="bg-white">
        <Tabs
          data={returnMockDataClassic(primaryTabs, buttonElement, textElement)}
          activeTab={activeTabClassic}
          onTabChange={setActiveTabClassic}
          variant={'classic'}
        />
      </div>
    );
  },
};
