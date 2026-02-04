import Tabs, { TabsData } from 'components/Tabs/Tabs';
import { useEffect, useMemo, useState } from 'react';
import { IntlShape, useIntl } from 'react-intl';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { ClockIcon } from '@heroicons/react/24/outline';
import { messages } from './messages';

const createPrimaryTabs = (
  intl: IntlShape,
  isDisabled?: boolean,
  isProcessing?: boolean,
  isSimulate?: boolean,
  isApproved?: boolean
): TabsData[] => {
  return [
    {
      label: intl.formatMessage(messages.analyzeTabs),
      value: 'analyze',
      content: <Outlet />,
      isHidden: isSimulate,
    },
    {
      label: intl.formatMessage(messages.configureTabs),
      value: 'configure',
      content: <Outlet />,
      disabled: isDisabled,
    },
    {
      label: intl.formatMessage(messages.resultTabs),
      value: 'result',
      content: <Outlet />,
      disabled: isDisabled,
      rightIcon: isProcessing ? <ClockIcon className="text-primary-blue-700" /> : undefined,
    },
    {
      label: intl.formatMessage(messages.exportTabs),
      value: 'exports',
      content: <Outlet />,
      isHidden: isSimulate || !isApproved,
    },
    {
      label: intl.formatMessage(messages.auditTabs),
      value: 'audit',
      content: <Outlet />,
      disabled: isDisabled,
    },
  ];
};

export default function VariantTwinDetailsBody({
  isUiDisabled,
  isProcessing,
  isSimulate,
  isApproved,
}: {
  isUiDisabled: boolean;
  isProcessing: boolean;
  isSimulate: boolean;
  isApproved: boolean;
}) {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();

  const primaryTabs = useMemo(() => {
    return createPrimaryTabs(intl, isUiDisabled, isProcessing, isSimulate, isApproved).filter(
      (tab) => !tab.isHidden
    );
  }, [intl, isUiDisabled, isProcessing, isSimulate, isApproved]);
  const selectedTab = primaryTabs.find((tab) => location.pathname.includes(tab.value))?.value;

  const [activeTabMain, setActiveTabMain] = useState(selectedTab ?? primaryTabs[0].value);

  const handleTabChange = (newTab: string) => {
    setActiveTabMain(newTab);
    navigate(newTab);
  };

  useEffect(() => {
    const newTab = primaryTabs.find((tab) => location.pathname.includes(tab.value))?.value;

    setActiveTabMain(newTab as string);
  }, [location.pathname, setActiveTabMain, primaryTabs]);

  return (
    <div className="-m-4 h-full">
      <Tabs
        headerClasses="!bg-primary-gray-40"
        tabClasses="w-auto py-3 px-4 rounded-none"
        data={primaryTabs}
        activeTab={activeTabMain}
        variant="classic"
        onTabChange={handleTabChange}
      />
    </div>
  );
}
