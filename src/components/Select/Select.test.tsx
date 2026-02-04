import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Select, { SelectProps } from './Select';

const setup = ({
  disabled = false,
  required = false,
  error = false,
  onChange = vi.fn(),
  hint,
}: Omit<SelectProps, 'label'> = {}) => {
  render(
    <Select
      label="test label"
      error={error}
      disabled={disabled}
      onChange={onChange}
      required={required}
      options={[{ label: 'Test label', value: 'test' }]}
      hint={hint}
      data-testid="test_select"
    />
  );
};

describe('Input', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test_select')).toBeTruthy();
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
      screen.getByTestId('test_select').classList.contains('!border-notification-error')
    ).toBeTruthy();
  });

  it('should be disabled', async () => {
    setup({ disabled: true });

    expect(screen.getByTestId('test_select')).toHaveProperty('disabled', true);
  });

  it('should call the onChange function', async () => {
    const mockChange = vi.fn();
    setup({ onChange: mockChange });

    fireEvent.click(screen.getByTestId('test_select'));
    fireEvent.click(
      screen.getByTestId('test_select')?.parentElement?.querySelector('ul li')
        ?.firstChild as HTMLElement
    );

    expect(mockChange).toHaveBeenCalled();
  });
});
