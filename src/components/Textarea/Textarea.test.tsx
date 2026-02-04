import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Textarea, { TextareaProps } from './Textarea';

const setup = ({
  disabled = false,
  required = false,
  error = false,
  onChange = vi.fn(),
  hint,
}: Omit<TextareaProps, 'label' | 'name'> = {}) => {
  render(
    <Textarea
      name="test"
      label="test label"
      error={error}
      disabled={disabled}
      onChange={onChange}
      required={required}
      hint={hint}
      data-testid="test_textarea"
    />
  );
};

describe('Textarea', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test_textarea')).toBeTruthy();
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
      screen.getByTestId('test_textarea').classList.contains('!border-notification-error')
    ).toBeTruthy();
  });

  it('should be disabled', async () => {
    setup({ disabled: true });

    expect(screen.getByTestId('test_textarea')).toHaveProperty('disabled', true);
  });

  it('should call the onChange function', async () => {
    const mockChange = vi.fn();
    setup({ onChange: mockChange });

    fireEvent.change(screen.getByTestId('test_textarea'), {
      target: { value: 'test change' },
    });

    expect(mockChange).toHaveBeenCalled();
  });
});
