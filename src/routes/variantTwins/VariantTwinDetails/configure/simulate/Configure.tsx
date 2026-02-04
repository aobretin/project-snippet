import Body1 from 'components/Text/Body1';
import H2 from 'components/Text/H2';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { messages } from './messages';
import Tabs, { TabsData } from 'components/Tabs/Tabs';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { useMemo, useState } from 'react';

const createPrimaryTabs = (intl: IntlShape): TabsData[] => {
  return [
    {
      label: intl.formatMessage(messages.database),
      value: 'database',
      content: <Outlet />,
      panelClassName: 'p-0',
    },
  ];
};

export default function Configure() {
  const intl = useIntl();
  const location = useLocation();
  const navigate = useNavigate();

  const primaryTabs = useMemo(() => createPrimaryTabs(intl), [intl]);
  const selectedTab = primaryTabs.find((tab) => location.pathname.includes(tab.value))?.value;
  const [activeTabMain, setActiveTabMain] = useState(selectedTab ?? primaryTabs[0].value);

  const handleTabChange = (newTab: string) => {
    setActiveTabMain(newTab);
    navigate(newTab);
  };

  return (
    <div className="text-black h-full mb-5">
      <div className="pt-2 pb-4">
        <H2>
          <FormattedMessage {...messages.title} />
        </H2>
        <Body1>
          <FormattedMessage {...messages.subtitle} />
        </Body1>
      </div>
      <Tabs
        headerClasses="p-0 flex flex-row justify-between"
        tabClasses="w-1/5 flex flex-row -mb-[2px]"
        data={primaryTabs}
        activeTab={activeTabMain}
        onTabChange={handleTabChange}
      />
    </div>
  );
}
