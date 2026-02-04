import { vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import NotificationsContainer from '../NotificationsContainer';
import { Notification, NotificationTypes } from 'models/notifications';

afterEach(() => {
  vi.restoreAllMocks();
});

interface MockNotifications {
  [key: string]: Notification;
}

const MOCK_NOTIFICATIONS: MockNotifications = {
  SUCCESS: {
    type: NotificationTypes.SUCCESS,
    message: 'This is a success notification',
  },
  ERROR: {
    type: NotificationTypes.ERROR,
    message: 'This is an error notification',
  },
  DISMISSABLE_TIMER: {
    type: NotificationTypes.SUCCESS,
    message: 'This is a dismissable notification',
  },
};

const setup = (mockNotificationSetup: Notification, duration = 5000) => {
  const props = {
    notifications: [mockNotificationSetup],
    onNotificationDismiss: vi.fn(),
    duration: duration,
  };

  const rendered = render(<NotificationsContainer {...props} />);

  return { rendered, props };
};

describe('Notifications Container component', () => {
  it('should render success notification', () => {
    const {
      rendered: { getByText },
    } = setup(MOCK_NOTIFICATIONS.SUCCESS);

    expect(getByText(MOCK_NOTIFICATIONS.SUCCESS.message)).toBeTruthy();
  });

  it('should render error notification', () => {
    const {
      rendered: { getByText },
    } = setup(MOCK_NOTIFICATIONS.ERROR);

    expect(getByText(MOCK_NOTIFICATIONS.ERROR.message)).toBeTruthy();
  });

  it('should trigger close action when x button is clicked', () => {
    const {
      rendered: { getByTestId },
      props,
    } = setup(MOCK_NOTIFICATIONS.SUCCESS, 0);
    fireEvent.click(getByTestId('close-button'));

    expect(props.onNotificationDismiss.mock.calls.length).toBe(1);
  });

  it('should automatically close after the specified duration', () => {
    vi.useFakeTimers();
    const { props } = setup(MOCK_NOTIFICATIONS.DISMISSABLE_TIMER, 4000);

    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(props.onNotificationDismiss.mock.calls.length).toBe(1);
  });
});
