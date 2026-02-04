import Tabs, { TabsData } from 'components/Tabs/Tabs';
import { useMemo, useState } from 'react';
import { IntlShape, useIntl } from 'react-intl';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { messages } from './messages';
import { DataEmbassyPermissions } from 'lib/useAuth';

const createTabs = (intl: IntlShape): TabsData[] => {
  return [
    {
      label: intl.formatMessage(messages.variantTwinsTabs),
      value: 'variant-twins',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.relinkTabs),
      value: 'relink',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.reverseTabs),
      value: 'reverse',
      content: <Outlet />,
      roles: [DataEmbassyPermissions.CanReversePseudonym],
    },
  ];
};

export default function ProjectDetailsJobs() {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = useMemo(() => createTabs(intl), [intl]);
  const selectedTab = tabs.find((tab) => location.pathname.includes(tab.value))?.value;

  const [activeTab, setActiveTab] = useState(selectedTab ?? tabs[0].value);

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    navigate(newTab);
  };

  return (
    <div className="-mt-4 h-full">
      <Tabs
        tabClasses="w-auto py-3 px-4 rounded-none"
        data={tabs}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );
}
