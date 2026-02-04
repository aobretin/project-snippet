import { CollapsePanel } from 'components/CollapseCard';
import AdvancedSettings from './AdvancedSettings';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { useIntl } from 'react-intl';
import { messages } from './messages';
import Tabs from 'components/Tabs/Tabs';
import { DetectionProfile } from 'api-gen/api';
import TestConfiguration from './TestConfiguration';

interface ViewDetectionProfileCompletedProps {
  profile: DetectionProfile;
  isApproved: boolean;
}

function lastSegment(path: string) {
  const segments = path.split('/');
  return segments[segments.length - 1];
}

export default function ViewDetectionProfileCompleted({
  profile,
  isApproved,
}: ViewDetectionProfileCompletedProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <Tabs
        variant="classic"
        data={[
          {
            label: intl.formatMessage(messages.naturalLanguage),
            value: 'natural-language',
            content: <Outlet />,
            panelClassName: 'p-0 pt-4 !static',
          },
          {
            label: intl.formatMessage(messages.regex),
            value: 'regex',
            content: <Outlet />,
            panelClassName: 'p-0 pt-4 !static',
          },
          {
            label: intl.formatMessage(messages.list),
            value: 'list',
            content: <Outlet />,
            panelClassName: 'p-0 pt-4 !static',
          },
        ]}
        onTabChange={(tab: string) => {
          navigate(tab);
        }}
        activeTab={lastSegment(location.pathname)}
      />

      {/* Special case to handle the index route without the need for a tab */}
      {lastSegment(location.pathname) === profile.id && <Outlet />}

      <CollapsePanel title={intl.formatMessage(messages.advancedSettings)} className="rounded">
        <AdvancedSettings isApproved={isApproved} />
      </CollapsePanel>
      <CollapsePanel
        title={intl.formatMessage(messages.testConfiguration)}
        className="rounded"
        disabled={!profile.labelSettings.length}
      >
        <TestConfiguration profileId={profile.id} />
      </CollapsePanel>
    </>
  );
}
