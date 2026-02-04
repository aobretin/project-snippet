import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Outlet, useLocation, useNavigate } from 'react-router';
import Body1 from 'components/Text/Body1';
import H2 from 'components/Text/H2';
import Tabs, { TabsData } from 'components/Tabs/Tabs';

import { messages } from './messages';
import { PREVIEW_OUTPUT, SCHEMA, SCORECARD } from 'lib/constants';
import Button from 'components/Button/Button';
import { useMemo, useState, useEffect } from 'react';
import { TaskStatus } from 'api-gen/api';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

const createPrimaryTabs = (intl: IntlShape, isSimulate: boolean): TabsData[] => {
  return [
    {
      label: intl.formatMessage(isSimulate ? messages.review : messages.scorecard),
      value: SCORECARD,
      content: <Outlet />,
    },
    {
      label: intl.formatMessage(messages.schema),
      value: SCHEMA,
      content: <Outlet />,
      isHidden: isSimulate,
    },
  ];
};

export default function Result() {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();
  const { variantTwin, isSimulate } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);

  const isTaskCompleted = variantTwin.task?.status === TaskStatus.Completed;
  const primaryTabs = useMemo(
    () => createPrimaryTabs(intl, isSimulate).filter((tab) => !tab.isHidden),
    [intl, isSimulate]
  );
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
    <div className="text-black h-full flex flex-col">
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
      >
        <div className="flex flex-row gap-2 pb-2 w-[50%] justify-end">
          {isTaskCompleted && (
            <Button size="S" variant="ghost" onClick={() => navigate(PREVIEW_OUTPUT)}>
              <FormattedMessage {...messages.outputPreview} />
            </Button>
          )}
        </div>
      </Tabs>
    </div>
  );
}
