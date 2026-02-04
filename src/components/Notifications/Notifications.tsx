import { useNotifications } from 'lib/contexts/notifications';
import NotificationsContainer from './components/NotificationsContainer';

export default function Notifications() {
  const { notifications, removeNotification } = useNotifications();

  const onNotificationDismiss = (message: string) => {
    removeNotification(message);
  };

  return (
    <NotificationsContainer
      onNotificationDismiss={onNotificationDismiss}
      notifications={notifications}
    />
  );
}
