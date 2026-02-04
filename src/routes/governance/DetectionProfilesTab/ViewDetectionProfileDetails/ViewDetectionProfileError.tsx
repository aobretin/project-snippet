import { TabPanel, TabsBody, Tabs as MTWTabs } from '@material-tailwind/react';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Button from 'components/Button/Button';
import CreateDetectionProfileModal from '../CreateDetectionProfileModal/CreateDetectionProfileModal';
import { useState } from 'react';
import { DetectionProfile } from 'api-gen/api';

interface ViewDetectionProfileErrorProps {
  profile: DetectionProfile;
}

export default function ViewDetectionProfileError({ profile }: ViewDetectionProfileErrorProps) {
  const intl = useIntl();

  const [isEditProfileVisible, setIsEditProfileVisible] = useState<boolean>(false);

  return (
    <MTWTabs className="h-full overflow-clip">
      <TabsBody className="h-full overflow-clip">
        <TabPanel value="error" className="!opacity-100 h-full bg-white">
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="rounded-full h-16 w-16 bg-red-50 flex items-center justify-center mb-8">
              <svg
                className="h-8 w-8 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-red-600">
              {intl.formatMessage(messages.processingError)}
            </h2>
            <p className="text-gray-600 mb-5">
              {intl.formatMessage(messages.processingErrorDescription)}
            </p>

            <Button variant="primary" onClick={() => setIsEditProfileVisible(true)} size="M">
              <FormattedMessage {...messages.retryButtonText} />
            </Button>
          </div>
        </TabPanel>
      </TabsBody>

      <CreateDetectionProfileModal
        group={profile.group}
        profile={profile}
        open={isEditProfileVisible}
        onClose={() => setIsEditProfileVisible(false)}
        hasOnlyUploadedFile
      />
    </MTWTabs>
  );
}
