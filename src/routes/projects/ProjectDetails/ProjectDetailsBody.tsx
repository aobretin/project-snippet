import Tabs, { TabsData } from 'components/Tabs/Tabs';
import { useMemo, useState } from 'react';
import { IntlShape, useIntl } from 'react-intl';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { messages } from './messages';

const createPrimaryTabs = (intl: IntlShape): TabsData[] => {
  return [
    {
      label: intl.formatMessage(messages.jobsTabs),
      value: 'jobs',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.datasetsTabs),
      value: 'datasets',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.auditTabs),
      value: 'audit',
      content: <Outlet />,
    },
  ];
};

export default function ProjectDetailsBody() {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();

  const primaryTabs = useMemo(() => createPrimaryTabs(intl), [intl]);
  const selectedTab = primaryTabs.find((tab) => location.pathname.includes(tab.value))?.value;

  const [activeTabMain, setActiveTabMain] = useState(selectedTab ?? primaryTabs[0].value);

  const handleTabChange = (newTab: string) => {
    setActiveTabMain(newTab);
    navigate(newTab);
  };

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
