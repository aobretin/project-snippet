import { Dispatch } from 'react';

export enum NotificationActionKeys {
  ADD_NOTIFICATION = 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION = 'REMOVE_NOTIFICATION',
}

export enum NotificationTypes {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
}

type NotificationActionTypes = keyof typeof NotificationActionKeys;

export interface Notification {
  type?: NotificationTypes;
  message: string;
  testId?: string;
}

export interface UseNotifications {
  notifications: Notification[];
  addNotification: (notification: Notification) => void | boolean;
  removeNotification: (message: string) => void;
}

export interface NotificationAction {
  action: NotificationActionTypes;
  config: Notification;
}

export interface InitialNotificationContext {
  notifications: Notification[];
  dispatchNotifications: Dispatch<NotificationAction>;
}
