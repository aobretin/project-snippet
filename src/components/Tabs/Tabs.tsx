import { ReactNode, useContext } from 'react';
import {
  Tabs as MTWTabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
  Badge,
  TabsProps as MTWTabsProps,
} from '@material-tailwind/react';
import clsx from 'clsx';
import { AuthContextProvider, DataEmbassyPermissions } from 'lib/useAuth';
import { Outlet } from 'react-router';

export interface TabsData {
  label: string;
  value: string;
  content?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isHidden?: boolean;
  badgeContent?: number;
  disabled?: boolean;
  panelClassName?: string;
  roles?: DataEmbassyPermissions[];
}

export interface TabsProps extends Omit<MTWTabsProps, 'children'> {
  data: TabsData[];
  onTabChange: (value: string) => void;
  activeTab: string;
  children?: ReactNode;
  headerClasses?: string;
  containerClasses?: string;
  tabClasses?: string;
  variant?: 'primary' | 'classic';
}

export default function Tabs({
  data,
  onTabChange,
  activeTab,
  variant = 'primary',
  containerClasses,
  headerClasses,
  tabClasses,
  children,
}: TabsProps) {
  const isPrimary = variant === 'primary';
  const isClassic = variant === 'classic';
  const isActive = (value: string) => activeTab === value;
  const { user, isAdmin } = useContext(AuthContextProvider);

  return (
    <MTWTabs value={activeTab} className={`h-full overflow-clip ${containerClasses ?? ''}`}>
      <TabsHeader
        className={clsx(
          {
            'rounded-none border-b border-blue-gray-50 bg-transparent p-0': isPrimary,
            'bg-gray-200 p-0 rounded-none bg-opacity-80': isClassic,
          },
          headerClasses
        )}
        indicatorProps={{
          className: 'bg-transparent shadow-none rounded-none',
        }}
      >
        {data
          .filter(({ roles }) => {
            if (!roles) {
              return true;
            }

            return isAdmin || roles.some((role) => user?.roles?.includes(role));
          })
          .map(({ label, value, disabled, leftIcon, rightIcon, badgeContent }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => {
                if (isActive(value)) return;
                onTabChange(value);
              }}
              className={clsx(
                {
                  'hover:bg-gray-200': !isActive(value) && isPrimary,
                  rounded: !isActive(value) && isClassic,
                  'border-b-2 border-blue-500': isActive(value) && isPrimary,
                  'bg-white px-0 rounded-t': isActive(value) && isClassic,
                },
                tabClasses
              )}
              disabled={disabled}
            >
              <div className="flex items-center gap-5">
                {leftIcon && <span className="w-5 h-5">{leftIcon}</span>}
                {label}
                {badgeContent && (
                  <Badge
                    content={badgeContent}
                    color={activeTab === value ? 'blue' : 'gray'}
                    className="py-0 px-0 text-xs font-small text-white w-1 h-1 min-h-[18px] min-w-[18px] text-[11px]"
                  />
                )}
                {rightIcon && <span className="w-5 h-5">{rightIcon}</span>}
              </div>
            </Tab>
          ))}
        {children}
      </TabsHeader>
      {activeTab ? (
        <TabsBody className="h-full overflow-clip">
          {data.map(({ value, content, panelClassName }) => {
            return (
              content &&
              isActive(value) && (
                <TabPanel
                  key={value}
                  value={value}
                  className={`!opacity-100 h-full bg-white ${panelClassName}`}
                >
                  {content}
                </TabPanel>
              )
            );
          })}
        </TabsBody>
      ) : (
        <Outlet />
      )}
    </MTWTabs>
  );
}
