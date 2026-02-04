import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { NotificationTypes } from 'models/notifications';
import NotificationsContainer, { NotificationsProps } from './components/NotificationsContainer';
import Notifications from './Notifications';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof Notifications> = {
  title: 'v5/Notifications',
  component: NotificationsContainer,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: NotificationsProps = {
  notifications: [],
  onNotificationDismiss: () => ({}),
  isVisible: true,
  duration: 5000,
};

export const Default: Story = {
  args: {
    ...defaultArgs,
    notifications: [{ message: 'Success Message', type: NotificationTypes.SUCCESS }],
  },
};

export const SuccessNotification: Story = {
  args: {
    ...defaultArgs,
    notifications: [{ message: 'Success Message', type: NotificationTypes.SUCCESS }],
  },
};

export const ErrorNotification: Story = {
  args: {
    ...defaultArgs,
    notifications: [{ message: 'Error Message', type: NotificationTypes.ERROR }],
  },
};

export const MultipleNotifications: Story = {
  args: {
    ...defaultArgs,
    notifications: [
      { message: 'Success Message', type: NotificationTypes.SUCCESS },
      { message: 'Error Message', type: NotificationTypes.ERROR },
    ],
  },
};

export const CloseNotification: Story = {
  render: function Render() {
    const [isAlertVisible, setAlertVisible] = useState(true);
    const handleCloseAlert = () => {
      setAlertVisible(false);
    };

    return (
      <div>
        <NotificationsContainer
          notifications={[
            { message: 'This notification can be closed', type: NotificationTypes.SUCCESS },
          ]}
          isVisible={isAlertVisible}
          onNotificationDismiss={handleCloseAlert}
        />
      </div>
    );
  },
};

export const Disappear5Seconds: Story = {
  render: function Render() {
    const [isAlertVisible, setAlertVisible] = useState(true);
    const handleCloseAlert = () => {
      setAlertVisible(false);
    };

    return (
      <div>
        {isAlertVisible ? (
          <NotificationsContainer
            notifications={[
              {
                message: 'This message will disappear in 5 seconds',
                type: NotificationTypes.SUCCESS,
              },
            ]}
            isVisible={isAlertVisible}
            onNotificationDismiss={handleCloseAlert}
          />
        ) : (
          <p className="text-black">This notification disappeared after 5 seconds</p> // This is just for Storybook demo
        )}
      </div>
    );
  },
};

export const Disappear5Minutes: Story = {
  render: function Render() {
    const [isAlertVisible, setAlertVisible] = useState(true);

    const handleCloseAlert = () => {
      setAlertVisible(false);
    };

    const alertDuration = 300000; // 300000 milliseconds = 5 minutes

    return (
      <div>
        {isAlertVisible ? (
          <NotificationsContainer
            notifications={[
              {
                message: 'This message will disappear in 5 minutes',
                type: NotificationTypes.SUCCESS,
              },
            ]}
            isVisible={isAlertVisible}
            onNotificationDismiss={handleCloseAlert}
            duration={alertDuration}
          />
        ) : (
          <p className="text-black">This notification disappeared after 5 minutes</p> // This is just for Storybook demo
        )}
      </div>
    );
  },
};
