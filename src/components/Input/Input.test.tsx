import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Input, { InputProps } from './Input';
import { PlayIcon } from '@heroicons/react/20/solid';

const setup = ({
  disabled = false,
  required = false,
  error = false,
  onChange = vi.fn(),
  iconLeft = null,
  iconRight = null,
  hint,
}: Omit<InputProps, 'label' | 'name'> = {}) => {
  render(
    <Input
      name="test"
      label="test label"
      error={error}
      disabled={disabled}
      onChange={onChange}
      required={required}
      hint={hint}
      iconLeft={iconLeft}
      iconRight={iconRight}
      data-testid="test_input"
    />
  );
};

describe('Input', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test_input')).toBeTruthy();
  });

  it('should render a hint', async () => {
    setup({ hint: 'my cool hint' });

    expect(screen.getByText('my cool hint')).toBeTruthy();
  });

  it('should be required', async () => {
    setup({ required: true });

    expect(screen.getByText('test label*')).toBeTruthy();
  });

  it('should have error state', async () => {
    setup({ error: true });

    expect(
      screen.getByTestId('test_input').classList.contains('!border-notification-error')
    ).toBeTruthy();
  });

  it('should be disabled', async () => {
    setup({ disabled: true });

    expect(screen.getByTestId('test_input')).toHaveProperty('disabled', true);
  });

  it('should render left and right icons', async () => {
    setup({ iconLeft: <PlayIcon />, iconRight: <PlayIcon /> });

    expect(screen.getByTestId('input-icon-left')).toBeTruthy();
    expect(screen.getByTestId('input-icon-right')).toBeTruthy();
  });

  it('should call the onChange function', async () => {
    const mockChange = vi.fn();
    setup({ onChange: mockChange });

    fireEvent.change(screen.getByTestId('test_input'), {
      target: { value: 'test change' },
    });

    expect(mockChange).toHaveBeenCalled();
  });
});
