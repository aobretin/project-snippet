import { FormattedMessage, useIntl } from 'react-intl';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';

import { messages } from './messages';

type AdvancedSettingsProps = {
  isApproved: boolean;
};

export default function AdvancedSettings({ isApproved }: AdvancedSettingsProps) {
  const intl = useIntl();
  return (
    <div className="p-4 pl-2 flex flex-row justify-between items-center gap-20">
      <div className="w-1/3 border-b pb-3">
        <div className="flex flex-col">
          <div className="flex flex-row justify-between items-center">
            <FormattedMessage {...messages.chunkSize} />
            <Controller
              name="chunkSize"
              rules={{
                required: intl.formatMessage(messages.requiredError, {
                  value: intl.formatMessage(messages.chunkSize),
                }),
                min: {
                  value: 1,
                  message: intl.formatMessage(messages.rangeError, {
                    value: intl.formatMessage(messages.chunkSize),
                    min: 1,
                    max: 1000,
                  }),
                },
                max: {
                  value: 1000,
                  message: intl.formatMessage(messages.rangeError, {
                    value: intl.formatMessage(messages.chunkSize),
                    min: 1,
                    max: 1000,
                  }),
                },
              }}
              render={({ field }) => (
                <input
                  type="text"
                  className="bg-transparent border-2 w-14 p-2"
                  {...field}
                  disabled={isApproved}
                />
              )}
            />
          </div>
          <div className="text-center text-notification-error">
            <ErrorMessage name="chunkSize" />
          </div>
        </div>
      </div>
      <div className="w-1/3 border-b pb-3">
        <div className="flex flex-row justify-between items-center">
          <FormattedMessage {...messages.chunkOverlap} />
          <Controller
            name="chunkOverlap"
            rules={{
              required: intl.formatMessage(messages.requiredError, {
                value: intl.formatMessage(messages.chunkOverlap),
              }),
              min: {
                value: 0,
                message: intl.formatMessage(messages.rangeError, {
                  value: intl.formatMessage(messages.chunkOverlap),
                  min: 0,
                  max: 500,
                }),
              },
              max: {
                value: 500,
                message: intl.formatMessage(messages.rangeError, {
                  value: intl.formatMessage(messages.chunkOverlap),
                  min: 0,
                  max: 500,
                }),
              },
            }}
            render={({ field }) => (
              <input
                type="text"
                className="bg-transparent border-2 w-14 p-2"
                {...field}
                disabled={isApproved}
              />
            )}
          />
        </div>
        <div className="text-center text-notification-error">
          <ErrorMessage name="chunkOverlap" />
        </div>
      </div>
      <div className="w-1/3 border-b pb-3">
        <div className="flex flex-row justify-between items-center">
          <FormattedMessage {...messages.batchSize} />
          <Controller
            name="batchSize"
            rules={{
              required: intl.formatMessage(messages.requiredError, {
                value: intl.formatMessage(messages.batchSize),
              }),
              min: {
                value: 1,
                message: intl.formatMessage(messages.rangeError, {
                  value: intl.formatMessage(messages.batchSize),
                  min: 1,
                  max: 128,
                }),
              },
              max: {
                value: 128,
                message: intl.formatMessage(messages.rangeError, {
                  value: intl.formatMessage(messages.batchSize),
                  min: 1,
                  max: 128,
                }),
              },
            }}
            render={({ field }) => (
              <input
                type="text"
                className="bg-transparent border-2 w-14 p-2"
                {...field}
                disabled={isApproved}
              />
            )}
          />
        </div>
        <div className="text-center text-notification-error">
          <ErrorMessage name="batchSize" />
        </div>
      </div>
    </div>
  );
}
