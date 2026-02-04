import { fireEvent, render, waitFor, screen } from '@testing-library/react';
import { vi } from 'vitest';

import TimeoutModal from './TimeoutModal';
import TestProviders from 'test-utils/TestProviders';

const LOGOUT_BUTTON_ID = 'logout-button';
const KEEP_WORKING_BUTTON_ID = 'keep-working-button';

const setup = ({
  countDownTo = new Date(Date.now() + 1000),
  onKeepWorking = vi.fn(),
  onLogout = vi.fn(),
  open = false,
} = {}) => {
  render(
    <TestProviders>
      <TimeoutModal
        countDownTo={countDownTo}
        onKeepWorking={onKeepWorking}
        onLogout={onLogout}
        open={open}
      />
    </TestProviders>
  );
};

describe('TimeoutModal', () => {
  it('should not be open when open is false', async () => {
    setup();

    expect(screen.queryByTestId(LOGOUT_BUTTON_ID)).toBeFalsy();
  });

  it('should display a modal form when open is true', async () => {
    setup({ open: true });

    expect(screen.queryByTestId(LOGOUT_BUTTON_ID)).toBeTruthy();
  });

  it('calls onLogout when logout button is clicked', async () => {
    const onLogout = vi.fn();
    setup({ open: true, onLogout });

    fireEvent.click(screen.queryByTestId(LOGOUT_BUTTON_ID) as HTMLElement);
    await waitFor(() => expect(onLogout).toBeCalled());
  });

  it('calls onKeepWorking when keep working button is clicked', async () => {
    const onKeepWorking = vi.fn();
    setup({ open: true, onKeepWorking });

    fireEvent.click(screen.queryByTestId(KEEP_WORKING_BUTTON_ID) as HTMLElement);
    await waitFor(() => expect(onKeepWorking).toBeCalled());
  });
});
