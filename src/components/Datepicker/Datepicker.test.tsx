import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Datepicker, { DatepickerProps } from './Datepicker';
import TestProviders from 'test-utils/TestProviders';

const setup = ({
  mode = 'single',
  disabled = false,
  standalone = false,
  defaultDates = [],
  isDouble,
  onChange = vi.fn(),
}: DatepickerProps = {}) => {
  render(
    <TestProviders>
      <Datepicker
        mode={mode}
        disabled={disabled}
        defaultDates={defaultDates}
        standalone={standalone}
        isDouble={isDouble}
        onChange={onChange}
        data-testid="test-datepicker"
      />
    </TestProviders>
  );
};

describe('Datepicker', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test-datepicker-wrapper')).toBeTruthy();
  });

  it('should select a date', async () => {
    setup();

    fireEvent.focus(screen.getByTestId('test-datepicker-input'));

    expect(await screen.findByTestId('test-datepicker-calendar-0')).toBeTruthy();

    fireEvent.click(screen.getByText('23'));

    expect((screen.getByTestId('test-datepicker-input') as HTMLInputElement).value).toBeTruthy();
  });

  it('should be disabled', async () => {
    setup({ disabled: true });

    expect(screen.getByTestId('test-datepicker-input')).toHaveProperty('disabled', true);
  });

  it('should be standalone', async () => {
    setup({ standalone: true });

    expect(screen.queryByTestId('test-datepicker-input')).toBeFalsy();
    expect(screen.getByTestId('test-datepicker-calendar-0')).toBeTruthy();
  });

  it('should be double', async () => {
    setup({ standalone: true, mode: 'range', isDouble: true });

    expect(screen.getByTestId('test-datepicker-calendar-0')).toBeTruthy();
    expect(screen.getByTestId('test-datepicker-calendar-1')).toBeTruthy();
  });

  it('should be trigger onChange', async () => {
    const mockChange = vi.fn();
    setup({ standalone: true, onChange: mockChange });

    fireEvent.click(screen.getByText('23'));

    expect(mockChange).toHaveBeenCalled();
  });
});
