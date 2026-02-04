import { vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Cog6ToothIcon, Square3Stack3DIcon, UserCircleIcon } from '@heroicons/react/24/solid';
import Tabs, { TabsProps } from './Tabs';

const dataMock = [
  {
    label: 'First Tab',
    value: 'first',
    content: `This is the first tab.`,
    leftIcon: <Square3Stack3DIcon />,
    rightIcon: <UserCircleIcon />,
    badgeContent: '15',
  },
  {
    label: 'Second Tab',
    value: 'second',
    content: `This is the second tab.`,
    disabled: true,
    rightIcon: <UserCircleIcon />,
    badgeContent: '2',
  },
  {
    label: 'Third tab',
    value: 'third',
    content: `This is the third tab.`,
    leftIcon: <Cog6ToothIcon />,
    badgeContent: '5',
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
    content: `This is the fifth tab.`,
    leftIcon: <Square3Stack3DIcon />,
  },
];

const defaultActiveTab = dataMock.map((tabData) => tabData.value)[0];

const setup = ({
  data = dataMock,
  activeTab = defaultActiveTab,
  onTabChange = vi.fn(),
  variant = 'primary',
}: Omit<TabsProps, 'children'> = {}) => {
  render(<Tabs data={data} onTabChange={onTabChange} activeTab={activeTab} variant={variant} />);
};

describe('Tabs', () => {
  it('should display tabs element', async () => {
    setup();
    const tabs: HTMLInputElement = screen.getByRole('tablist');
    expect(tabs).toBeTruthy();
  });

  it('should display classic variant tabs element', async () => {
    setup({ variant: 'classic' });
    const tabs: HTMLInputElement = screen.getByRole('tablist');
    expect(tabs.classList.contains('bg-gray-200')).toBeTruthy();
  });

  it('should check if first tab is active', async () => {
    setup();
    const firstTab: HTMLElement = screen.getAllByRole('tab')[0];
    const firstTabClasses = firstTab.classList.values();
    expect(Array.from(firstTabClasses)).toEqual(expect.arrayContaining(['border-blue-500']));
  });

  it('should click on tab', async () => {
    setup();
    const firstTab: HTMLElement = screen.getAllByRole('tab')[0];
    expect(firstTab).toBeTruthy();
    fireEvent.click(firstTab);
    const firstTabClasses = firstTab.classList.values();
    expect(Array.from(firstTabClasses)).toEqual(expect.arrayContaining(['border-blue-500']));
  });
});
