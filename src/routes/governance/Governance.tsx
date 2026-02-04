import { useMemo, useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Outlet, useLocation, useNavigate, useRouteLoaderData } from 'react-router';

import AuthorizedOutlet from 'components/AuthorizedOutlet';
import { BreadcrumbsOverride } from 'components/Breadcrumbs/Breadcrumbs';
import Button from 'components/Button/Button';
import Tabs, { TabsData } from 'components/Tabs/Tabs';
import { DataEmbassyPermissions } from 'lib/useAuth';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import ImportConfigurations from 'routes/administration/ImportConfigurations/ImportConfigurations';

import { messages } from './messages';

interface GovernanceProps {
  isStructured: boolean;
}
const createPrimaryTabs = (intl: IntlShape, isStructured: boolean): TabsData[] => {
  return isStructured
    ? [
        {
          label: intl.formatMessage(messages.protectionRulesTab),
          value: 'protection-rules',
          content: <Outlet />,
        },
        {
          label: intl.formatMessage(messages.kAnonymityRulesTab),
          value: 'k-anonymity-rules',
          content: <Outlet />,
        },
        {
          label: intl.formatMessage(messages.tagAssignmentRulesTab),
          value: 'tag-assignment-rules',
          content: <Outlet />,
        },
        {
          label: intl.formatMessage(messages.riskScoreRulesTab),
          value: 'risk-score-rules',
          content: <Outlet />,
        },
      ]
    : [
        {
          label: intl.formatMessage(messages.detectionProfilesTab),
          value: 'detection-profiles',
          content: (
            <AuthorizedOutlet
              required={DataEmbassyPermissions.CanManageDetectionProfiles}
              any={[DataEmbassyPermissions.CanAdministerSystem]}
            />
          ),
        },
        {
          label: intl.formatMessage(messages.classificationProfilesTab),
          value: 'classification-profiles',
          content: (
            <AuthorizedOutlet
              required={DataEmbassyPermissions.CanManageClassificationProfiles}
              any={[DataEmbassyPermissions.CanAdministerSystem]}
            />
          ),
        },
        {
          label: intl.formatMessage(messages.protectionPoliciesTab),
          value: 'protection-policies',
          content: (
            <AuthorizedOutlet
              required={DataEmbassyPermissions.CanManagePolicy}
              any={[DataEmbassyPermissions.CanAdministerSystem]}
            />
          ),
          panelClassName: 'p-0',
        },
      ];
};

export default function Governance({ isStructured }: GovernanceProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const primaryTabs = useMemo(() => createPrimaryTabs(intl, isStructured), [intl, isStructured]);

  const selectedTab = primaryTabs.find((tab) => location.pathname.includes(tab.value))?.value;

  const [isImportConfigurationsModalOpen, setIsImportConfigurationsModalOpen] =
    useState<boolean>(false);

  const handleTabChange = (newTab: string) => {
    navigate(newTab);
  };

  const title = (
    <>
      <FormattedMessage {...messages.governance} />
      {isStructured ? (
        <FormattedMessage {...messages.governanceStructuredTitle} />
      ) : (
        featureFlags.enableStructuredProcessing && (
          <FormattedMessage {...messages.governanceUnstructuredTitle} />
        )
      )}
    </>
  );

  return (
    <div className="h-full mt-4">
      <BreadcrumbsOverride>
        <div className="flex flex-row justify-between">
          <h1 className="inline-block">{title}</h1>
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
        activeTab={selectedTab as string}
        variant="classic"
        onTabChange={handleTabChange}
      />
      {isImportConfigurationsModalOpen && (
        <ImportConfigurations onClose={() => setIsImportConfigurationsModalOpen(false)} />
      )}
    </div>
  );
}
