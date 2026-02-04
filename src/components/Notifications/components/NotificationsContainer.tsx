import * as React from 'react';
import { useEffect } from 'react';
import { Alert } from '@material-tailwind/react';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { Notification } from 'models/notifications';

export enum NotificationTypes {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
}

const notificationIcons = {
  [NotificationTypes.SUCCESS]: CheckCircleIcon,
  [NotificationTypes.ERROR]: ExclamationCircleIcon,
  [NotificationTypes.INFO]: InformationCircleIcon,
};

export interface NotificationsProps {
  notifications: Notification[];
  onNotificationDismiss: (message: string) => void;
  isVisible?: boolean;
  duration?: number;
}

export default function NotificationsContainer({
  notifications,
  onNotificationDismiss,
  isVisible = true,
  duration = 5000,
}: NotificationsProps) {
  const isStorybookDocs = document.body.classList.contains('sb-main-fullscreen'); // Storybook docs only

  useEffect(() => {
    if (!duration) {
      return;
    }

    const timerId = setTimeout(() => {
      notifications.forEach((notification) => onNotificationDismiss(notification.message));
    }, duration);

    return () => clearTimeout(timerId);
  }, [duration, notifications, onNotificationDismiss]);

  return (
    <React.Fragment>
      {notifications.map(({ message, type }, index) => {
        const NotificationIcon = notificationIcons[type as NotificationTypes];
        const topOffset = index * 60;
        return (
          isVisible && (
            <div
              key={index}
              className={clsx('z-[99999]', {
                [`fixed bottom-4 right-4 mb-[${topOffset}px]`]: !isStorybookDocs,
                [`position-relative bottom-4 end-4 mb-[10px]`]: isStorybookDocs,
              })}
            >
              <Alert
                icon={<NotificationIcon className={`w-6 h-6 text-notification-${type}`} />}
                className={`flex rounded bg-primary-gray-700 font-medium border-l-4 border-notification-${type}`}
              >
                {message}
                <XMarkIcon
                  data-testid="close-button"
                  onClick={() => onNotificationDismiss(message)}
                  className={`text-white align-middle text-center w-6 h-6 top-[30%] right-3 rounded-lg text-xs !absolute cursor-pointer`}
                />
              </Alert>
            </div>
          )
        );
      })}
    </React.Fragment>
  );
}
