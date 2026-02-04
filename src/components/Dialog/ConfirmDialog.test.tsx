import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ConfirmDialog, { ConfirmDialogProps } from './ConfirmDialog';
import TestProviders from 'test-utils/TestProviders';

const setup = ({
  title,
  text,
  icon,
  confirmWord,
  confirmButtonIsLoading,
  hasConfirm = true,
}: Omit<
  ConfirmDialogProps,
  'children' | 'open' | 'onClose' | 'confirmButtonText' | 'confirmButtonAction'
> = {}) => {
  render(
    <TestProviders>
      <ConfirmDialog
        icon={icon}
        title={title}
        text={text}
        confirmButtonText="Confirm"
        confirmWord={confirmWord}
        onClose={vi.fn()}
        hasConfirm={hasConfirm}
        confirmButtonIsLoading={confirmButtonIsLoading}
        confirmButtonAction={vi.fn()}
        open
        data-testid="dialog_test"
      />
    </TestProviders>
  );
};

describe('Confirm Dialog', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('dialog_test')).toBeTruthy();
  });

  it('should show the title', async () => {
    setup({ title: 'Test title' });

    expect(screen.getByText('Test title')).toBeTruthy();
  });

  it('should render an icon', async () => {
    setup({ icon: <div>Test icon</div> });

    expect(screen.getByText('Test icon')).toBeTruthy();
  });

  it('should confirm the word', async () => {
    setup({ confirmWord: 'SPECIAL' });

    expect(screen.getByText(/SPECIAL/i)).toBeTruthy();
    expect(screen.getByText('Confirm')).toHaveProperty('disabled', true);

    fireEvent.change(screen.getByTestId('confirm-input'), {
      target: { value: 'SPECIAL' },
    });

    waitFor(() => {
      expect(screen.getByText('Confirm')).toHaveProperty('disabled', false);
    });
  });

  it('should have confirm available if no confirmation required', async () => {
    setup({ hasConfirm: false });

    expect(screen.getByText('Confirm')).toHaveProperty('disabled', false);
  });
});
