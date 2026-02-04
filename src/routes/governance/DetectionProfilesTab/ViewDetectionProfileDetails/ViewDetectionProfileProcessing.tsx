import { TabPanel, TabsBody, Tabs as MTWTabs } from '@material-tailwind/react';
import { useIntl } from 'react-intl';
import { messages } from './messages';

export default function ViewDetectionProfileProcessing() {
  const intl = useIntl();

  return (
    <MTWTabs className="h-full overflow-clip">
      <TabsBody
        className="h-full overflow-clip"
        placeholder={null}
        onPointerEnterCapture={() => {}}
        onPointerLeaveCapture={() => {}}
      >
        <TabPanel value="error" className="!opacity-100 h-full bg-white">
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="mb-8">
              <svg className="h-16 w-16" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                {/* Outer static circle */}
                <circle cx="25" cy="25" r="23" stroke="#E2E8F0" strokeWidth="4" fill="none" />
                {/* Inner rotating circle */}
                <circle
                  className="animate-spin origin-center"
                  cx="25"
                  cy="25"
                  r="16"
                  stroke="#0EA5E9"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="75"
                  strokeDashoffset="50"
                  strokeLinecap="round"
                  style={{ animationDuration: '1s' }}
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-4">
              {intl.formatMessage(messages.checkingFileMessage)}
            </h2>
            <p className="text-gray-600">{intl.formatMessage(messages.processingFileMessage)}</p>
          </div>
        </TabPanel>
      </TabsBody>
    </MTWTabs>
  );
}
