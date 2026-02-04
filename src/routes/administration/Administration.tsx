import { useMemo, useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Outlet, useLocation, useNavigate, useRouteLoaderData } from 'react-router';

import { BreadcrumbsOverride } from 'components/Breadcrumbs/Breadcrumbs';
import Button from 'components/Button/Button';
import Tabs, { TabsData } from 'components/Tabs/Tabs';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import ImportConfigurations from './ImportConfigurations/ImportConfigurations';
import { messages } from './messages';

const createPrimaryTabs = (intl: IntlShape, enableStructuredProcessing: boolean): TabsData[] => {
  const tabs: TabsData[] = [
    {
      label: intl.formatMessage(messages.connectionProfiles),
      value: 'connection-profiles',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.tagManagement),
      value: 'tag-management',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.rolesAndPermissions),
      value: 'roles-and-permissions',
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.userManagement),
      value: 'user-management',
      content: <Outlet />,
    },
  ];

  return enableStructuredProcessing
    ? tabs
    : tabs.filter((tab) => ['roles-and-permissions', 'user-management'].includes(tab.value));
};

export default function Administration() {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;

  const primaryTabs = useMemo(
    () => createPrimaryTabs(intl, featureFlags.enableStructuredProcessing),
    [intl, featureFlags.enableStructuredProcessing]
  );
  const selectedTab = primaryTabs.find((tab) => location.pathname.includes(tab.value))?.value;

  const [activeTabMain, setActiveTabMain] = useState(selectedTab ?? primaryTabs[0].value);
  const [isImportConfigurationsModalOpen, setIsImportConfigurationsModalOpen] =
    useState<boolean>(false);

  const handleTabChange = (newTab: string) => {
    setActiveTabMain(newTab);
    navigate(newTab);
  };

  return (
    <div className="h-full mt-4">
      <BreadcrumbsOverride>
        <div className="flex flex-row justify-between">
          <h1 className="inline-block">
            <FormattedMessage {...messages.administration} />
          </h1>
          <Button onClick={() => setIsImportConfigurationsModalOpen(true)} variant="outlined">
            <FormattedMessage {...messages.importConfiguration} />
          </Button>
        </div>
      </BreadcrumbsOverride>
      <Tabs
        headerClasses="!bg-primary-gray-40"
        tabClasses="w-auto py-3 px-4 rounded-none"
        containerClasses="rounded-md"
        data={primaryTabs}
        activeTab={activeTabMain}
        variant="classic"
        onTabChange={handleTabChange}
      />
      {isImportConfigurationsModalOpen && (
        <ImportConfigurations onClose={() => setIsImportConfigurationsModalOpen(false)} />
      )}
    </div>
  );
}
