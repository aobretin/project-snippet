import React, {
  createContext,
  PropsWithChildren,
  Reducer,
  useCallback,
  useContext,
  useReducer,
} from 'react';

import {
  InitialNotificationContext,
  Notification,
  NotificationAction,
  UseNotifications,
  NotificationActionKeys,
} from 'models/notifications';

const isMessageAlreadyIn = (message: string, notifications: Notification[]): boolean => {
  return notifications.some((notification) => notification.message === message);
};

const initialNotifications: Notification[] = [];

const initialNotificationsContext: InitialNotificationContext = {
  notifications: initialNotifications,
  dispatchNotifications: () => ({}),
};

const stateReducer: Reducer<Notification[], NotificationAction> = (
  notifications: Notification[],
  newNotification: NotificationAction
): Notification[] => {
  switch (newNotification.action) {
    case NotificationActionKeys.ADD_NOTIFICATION:
      if (isMessageAlreadyIn(newNotification.config.message, notifications)) {
        return notifications;
      }

      return [newNotification.config, ...notifications];
    case NotificationActionKeys.REMOVE_NOTIFICATION: {
      const notificationToRemoveIndex = notifications.findIndex(
        (notification: Notification) => notification.message === newNotification.config.message
      );
      const cloneNotification = [...notifications];

      cloneNotification.splice(notificationToRemoveIndex, 1);
      return [...cloneNotification];
    }
    // because the linter would like to also test this case,
    // which wll never happen, it's just for being consequent with
    // what we return
    /* c8 ignore next*/
    default:
      /* c8 ignore next*/
      return notifications;
  }
};

const NotificationsContext = createContext(initialNotificationsContext);

export const useNotifications = (): UseNotifications => {
  const { notifications, dispatchNotifications } = useContext(NotificationsContext);

  const addNotification = useCallback(
    (notification: Notification) => {
      dispatchNotifications({
        action: NotificationActionKeys.ADD_NOTIFICATION,
        config: notification,
      });
    },
    [dispatchNotifications]
  );

  const removeNotification = useCallback(
    (message: string) => {
      dispatchNotifications({
        action: NotificationActionKeys.REMOVE_NOTIFICATION,
        config: { message },
      });
    },
    [dispatchNotifications]
  );

  return {
    notifications,
    addNotification,
    removeNotification,
  };
};

export const NotificationsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [notifications, dispatchNotifications] = useReducer(stateReducer, initialNotifications);
  return (
    <NotificationsContext.Provider value={{ notifications, dispatchNotifications }}>
      {children}
    </NotificationsContext.Provider>
  );
};
