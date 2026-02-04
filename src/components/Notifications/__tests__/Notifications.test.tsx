import React, { useEffect } from 'react';
import { render, fireEvent } from '@testing-library/react';
import TestProviders from 'test-utils/TestProviders';
import { useNotifications } from 'lib/contexts/notifications';
import { Notification, NotificationTypes } from 'models/notifications';
import Notifications from '../Notifications';

interface MockNotifications {
  [key: string]: Notification;
}

const MOCK_NOTIFICATIONS: MockNotifications = {
  SUCCESS: {
    message: 'This is a success notification',
    type: NotificationTypes.SUCCESS,
  },
  ERROR: {
    message: 'This is an error notification',
    type: NotificationTypes.ERROR,
  },
};

const Component: React.FC<{ mockNotificationSetup: Notification | Notification[] }> = ({
  mockNotificationSetup,
}) => {
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (Array.isArray(mockNotificationSetup)) {
      mockNotificationSetup.forEach((notfication) => addNotification(notfication));
    } else {
      addNotification(mockNotificationSetup);
    }
  }, [addNotification, mockNotificationSetup]);

  return <Notifications />;
};

const setup = (mockNotificationSetup: Notification | Notification[]) => {
  const rendered = render(
    <TestProviders>
      <Component mockNotificationSetup={mockNotificationSetup} />
    </TestProviders>
  );

  return { rendered };
};

describe('Notifications component', () => {
  it('should render both notification containers', () => {
    const {
      rendered: { getByText },
    } = setup([MOCK_NOTIFICATIONS.SUCCESS, MOCK_NOTIFICATIONS.ERROR]);

    expect(getByText('This is a success notification')).toBeTruthy();
    expect(getByText('This is an error notification')).toBeTruthy();
  });

  it('should render a notification only once if same text is provided', () => {
    const {
      rendered: { getAllByText },
    } = setup([MOCK_NOTIFICATIONS.SUCCESS, MOCK_NOTIFICATIONS.SUCCESS]);

    expect(getAllByText(MOCK_NOTIFICATIONS.SUCCESS.message).length).toBe(1);
  });

  it('should render both notification containersssss', () => {
    const {
      rendered: { getByText, getByTestId, queryByText },
    } = setup([MOCK_NOTIFICATIONS.SUCCESS]);
    expect(getByText('This is a success notification')).toBeTruthy();
    fireEvent.click(getByTestId('close-button'));
    expect(queryByText('This is a success notification')).toBeFalsy();
  });
});
