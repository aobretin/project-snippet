import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Button, { ButtonProps } from './Button';

const setup = ({
  disabled = false,
  isLoading = false,
  hasMultiActions = false,
  onClick = vi.fn(),
}: Omit<ButtonProps, 'children'> = {}) => {
  render(
    <Button
      data-testid="test_button"
      onClick={onClick}
      disabled={disabled}
      isLoading={isLoading}
      hasMultiActions={hasMultiActions}
    >
      test_value
    </Button>
  );
};

describe('Button', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test_button')).toBeTruthy();
    expect(screen.getByText('test_value')).toBeTruthy();
  });

  it('should trigger passed click event', async () => {
    const mockOnClick = vi.fn();
    setup({
      onClick: mockOnClick,
    });

    fireEvent.click(screen.getByTestId('test_button'));

    expect(mockOnClick).toHaveBeenCalled();
  });

  it('should not trigger passed click event if disabled', async () => {
    const mockOnClick = vi.fn();
    setup({
      onClick: mockOnClick,
      disabled: true,
    });

    fireEvent.click(screen.getByTestId('test_button'));

    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it('should show loading spinner', async () => {
    const mockOnClick = vi.fn();
    setup({
      onClick: mockOnClick,
      isLoading: true,
    });

    fireEvent.click(screen.getByTestId('test_button'));

    expect(mockOnClick).not.toHaveBeenCalled();
    expect(screen.getByTestId('button-loading-icon')).toBeTruthy();
  });

  it('should show multi action state', async () => {
    const mockOnClick = vi.fn();
    setup({
      onClick: mockOnClick,
      hasMultiActions: true,
    });

    fireEvent.click(screen.getByTestId('test_button'));

    expect(mockOnClick).not.toHaveBeenCalled();
    expect(screen.getByTestId('button-multi-action-icon')).toBeTruthy();
  });
});
